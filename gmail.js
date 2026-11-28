const LABEL_NAME = 'Unsubscribe';
// Stop before Apps Script's 6-minute limit; the next run picks up the threads still labeled.
const FIVE_MINUTES_MS = 5 * 60 * 1000;
const SINGLE_EMAIL = /^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/;
const MAX_SUBJECT = 100;

// mailto:list@example.com?subject=unsubscribe&body=... (Apps Script has no URL class to parse it)
const unsubscribeByEmail = (mailto) => {
  const [address, query = ''] = mailto.split('?');
  const params = Object.fromEntries(
    query
      .split('&')
      .filter(Boolean)
      .map((pair) => pair.split('=').map(decodeURIComponent)),
  );
  const to = decodeURIComponent(address);
  // The sender writes this header, so allow one recipient and a fixed body; otherwise a
  // labeled email could make you send its text to anyone.
  if (!SINGLE_EMAIL.test(to)) return `Skipped unsafe unsubscribe address: ${to}`;
  const subject = (params.subject || 'Unsubscribe').replace(/\s+/g, ' ').slice(0, MAX_SUBJECT);
  GmailApp.sendEmail(to, subject, 'Unsubscribe');
  return `Unsubscribe email sent to ${to}`;
};

const unsubscribe = (message) => {
  const header = message.getHeader('List-Unsubscribe');
  const url = header.match(/<(https?:\/\/[^>]+)>/)?.[1];
  const mailto = header.match(/<mailto:([^>]+)>/i)?.[1];
  if (!url && mailto) return unsubscribeByEmail(mailto);
  if (!url) return `No unsubscribe link: ${message.getSubject()}`;

  // RFC 8058 one-click senders expect a POST; a GET often only opens a confirmation page.
  const oneClick = /One-Click/i.test(message.getHeader('List-Unsubscribe-Post'));
  const options = oneClick
    ? { method: 'post', payload: 'List-Unsubscribe=One-Click', muteHttpExceptions: true }
    : { muteHttpExceptions: true };
  const status = UrlFetchApp.fetch(url, options).getResponseCode();
  return `Unsubscribe ${status} ${url}`;
};

function main() {
  const start = Date.now();
  const label = GmailApp.getUserLabelByName(LABEL_NAME);
  if (!label) return Logger.log(`Create a Gmail label named "${LABEL_NAME}" first.`);

  for (const thread of label.getThreads()) {
    if (Date.now() - start > FIVE_MINUTES_MS) return;
    // One bad link (DNS error, invalid URL) should not stop the rest of the run.
    try {
      Logger.log(unsubscribe(thread.getMessages()[0]));
    } catch (error) {
      Logger.log(`Failed: ${error.message}`);
    }
    thread.removeLabel(label);
  }
}
