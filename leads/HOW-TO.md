# Get every name and number in a Google Sheet

About 5 minutes, free, in your own Google account.

1. Open https://sheets.new and name the sheet "Andiamo leads". Keep it private: it holds people's phone numbers.
2. Click **Extensions > Apps Script**. Delete what is there and paste everything from `google-sheet.gs`. Save.
3. Click **Deploy > New deployment**. Choose the type **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone** (this lets the website add rows; it does not let anyone read your sheet)
4. Click **Deploy** and allow access when Google asks.
5. Copy the **Web app URL**. It ends in `/exec`.
6. Paste it in `index.html`, near the top of the script: `leads:'PASTE HERE',`

Test it: fill in the last page of the book with your own number. A row should appear and you should get an email.
If the sheet can't be reached, the website opens WhatsApp with the message ready instead.
