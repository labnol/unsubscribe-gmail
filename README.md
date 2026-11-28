
## $\textcolor{black}{🏆\ This\ Gmail\ tool\ won\ the\ ProductHunt\ Golden\ Kitty\ Award}$

![Google Sheet - Digest of Unsubscribed Emails](image.png 'Gmail Unsubscribe stores logs in your Google Sheet')

# Unsubscribe from Bulk Emails in Gmail

[Gmail Unsubscribe](https://www.labnol.org/internet/gmail-unsubscribe/28806/) is an open-source [Google Script](https://www.labnol.org/code/19959-gmail-unsubscribe) to help you easily unsubscribe your email address from unwanted newsletters and other bulk emails in Gmail. Follow this **[step-by-step guide](https://www.labnol.org/internet/gmail-unsubscribe/28806/)** for configuration.

[Email Studio for Gmail](https://emailstudio.pro) is a suite of tools that help you do more with Gmail. It includes Mail Merge, Email Scheduler, Unsubscriber, [Email Purge](https://www.labnol.org/internet/gmail-auto-purge/27605/) and more.

## How it works

1. Create a Gmail label named `Unsubscribe` and apply it to newsletters you no longer want.
2. Paste [gmail.js](gmail.js) into a new [Apps Script](https://script.google.com) project and run `main`, or add a time-driven trigger.
3. For each labeled thread, the script opens the link in the `List-Unsubscribe` header and then removes the label. If the sender supports [one-click unsubscribe (RFC 8058)](https://datatracker.ietf.org/doc/html/rfc8058), it sends the POST request that the standard requires. If the sender only offers a `mailto:` address, the script emails it from your account instead.

## Unroll.me Alternative

Unroll.me, a free online web app, also lets you unsubscribe from junk emails in Gmail with one click. The Unsubscriber Google Script is open source and, unlike Unroll.me, it neither collects any of your email messages nor does it sell your data to Uber.

## Gmail Addons with Google Script

The Gmail Unsubscriber script is developed by [Digital Inspiration](https://digitalinspiration.com), the best source for [Google Addons](https://www.labnol.org/internet/best-google-docs-add-ons/28440/) for Gmail, Google Drive and Google Workspace.

1. [Document Studio](https://workspace.google.com/marketplace/app/document_studio/429444628321) - Generate merged PDF documents from Google Sheets and Google Forms
2. [Gmail Mail Merge](https://workspace.google.com/marketplace/app/mail_merge_with_attachments/223404411203) - Send personalized emails in Gmail
3. [Gmail Backup](https://workspace.google.com/marketplace/app/save_emails_and_attachments/513239564707) - Download and automatically backup your Gmail messages and attachments to Google Drive.

### Gmail Unsubscribe Author

Written by [Amit Agarwal](https://www.labnol.org/about). I am Google Developers Expert for Google Workspace and Google Apps Script. Follow me on [X](https://x.com/labnol).
