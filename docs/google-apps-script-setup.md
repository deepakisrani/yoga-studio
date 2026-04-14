# Google Apps Script Setup for Inquiry Forms

This guide walks you through connecting the yoga studio website forms to a Google Sheet.

## 1. Create the Google Sheet

1. Go to [Google Sheets](https://sheets.google.com) and create a new spreadsheet
2. Name it "Yoga Studio Inquiries"
3. In row 1, add these column headers:
   - A1: `Timestamp`
   - B1: `Name`
   - C1: `Email`
   - D1: `Phone`
   - E1: `Message`
   - F1: `Cohort`

## 2. Add the Apps Script

1. In the spreadsheet, go to **Extensions → Apps Script**
2. Delete any existing code and paste:

```javascript
function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);

    // Validate secret
    var secret = PropertiesService.getScriptProperties().getProperty("FORM_SECRET");
    if (secret && data.secret !== secret) {
      return ContentService.createTextOutput(
        JSON.stringify({ status: "error", message: "Unauthorized" })
      ).setMimeType(ContentService.MimeType.JSON);
    }

    // Validate required fields
    if (!data.name || !data.email) {
      return ContentService.createTextOutput(
        JSON.stringify({ status: "error", message: "Name and email are required" })
      ).setMimeType(ContentService.MimeType.JSON);
    }

    // Validate email format
    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      return ContentService.createTextOutput(
        JSON.stringify({ status: "error", message: "Invalid email format" })
      ).setMimeType(ContentService.MimeType.JSON);
    }

    // Append row
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    sheet.appendRow([
      new Date().toISOString(),
      data.name,
      data.email,
      data.phone || "",
      data.message || "",
      data.cohort || "General Inquiry",
    ]);

    return ContentService.createTextOutput(
      JSON.stringify({ status: "success" })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(
      JSON.stringify({ status: "error", message: error.message })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
```

3. Click **Save** (Ctrl+S)

## 3. Set the Shared Secret

1. In Apps Script, go to **Project Settings** (gear icon)
2. Scroll to **Script Properties** and click **Add script property**
3. Add:
   - Property: `FORM_SECRET`
   - Value: a random string (e.g., generate one at https://randomkeygen.com — use a 256-bit key)
4. Save

## 4. Deploy as Web App

1. Click **Deploy → New deployment**
2. Click the gear icon next to "Select type" and choose **Web app**
3. Set:
   - Description: "Yoga Studio Inquiry Form"
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Click **Deploy**
5. Authorize the app when prompted (review permissions and allow)
6. Copy the **Web app URL**

## 5. Configure the Website

1. In the yoga studio project root, create a `.env` file:

```
VITE_GOOGLE_SCRIPT_URL=<paste-web-app-url-here>
VITE_FORM_SECRET=<paste-same-secret-from-step-3>
```

2. Restart the dev server (`npm run dev`)

## Testing

1. Fill out and submit the inquiry form on the website
2. Check the Google Sheet — a new row should appear
3. Try submitting with empty fields to verify validation works
