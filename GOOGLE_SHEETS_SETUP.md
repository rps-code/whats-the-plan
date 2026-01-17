# Google Sheets Integration Setup

This app can pull experiences from a Google Sheet, making it easy for multiple people to add and edit experiences without touching code!

## Setup Instructions

### 1. Create Your Google Sheet

Create a new Google Sheet with the following columns (in this exact order):

| Name | Description | Price | Duration | Has Flights | Requires Driving | Drive Time | Tags |
|------|-------------|-------|----------|-------------|------------------|------------|------|
| Weekend in Paris | Romantic getaway with Eiffel Tower views | 350 | 48 | TRUE | FALSE | | romantic, city break |
| Lake District Hike | Scenic walk through the fells | 50 | 6 | FALSE | TRUE | 2.5 | outdoors, nature |

**Column Details:**
- **Name**: Experience name (required)
- **Description**: Short description of the experience (required)
- **Price**: Cost in £ (number, use 0 for free experiences)
- **Duration**: Time in hours (e.g., 1.5 = 1h 30m, 24 = 1 day, 48 = 2 days)
- **Has Flights**: TRUE or FALSE (or YES/NO)
- **Requires Driving**: TRUE or FALSE (or YES/NO)
- **Drive Time**: Hours of driving needed (optional, e.g., 2.5 = 2h 30m)
- **Tags**: Comma-separated tags (optional, e.g., "romantic, outdoors, adventure")

### 2. Make Your Sheet Public

1. Click the **Share** button in the top right
2. Change "Restricted" to **"Anyone with the link"**
3. Make sure the access level is **"Viewer"** (so others can't accidentally delete data)
4. Click **Copy link**

### 3. Get Your Sheet ID

From the URL you copied, extract the Sheet ID:

```
https://docs.google.com/spreadsheets/d/{SHEET_ID}/edit#gid={GID}
```

- **SHEET_ID**: The long string between `/d/` and `/edit`
- **GID**: The number after `#gid=` (usually 0 for the first tab)

### 4. Configure the App

Open `app/utils/googleSheets.ts` and update:

```typescript
const GOOGLE_SHEET_ID = 'YOUR_SHEET_ID_HERE' // Replace with your Sheet ID
const GID = '0' // Replace with your GID if not using the first tab
```

### 5. Test It

1. Save the file
2. Refresh your app
3. Open the browser console (F12)
4. You should see: `Loaded X experiences from Google Sheets`

## Adding New Experiences

Once set up, anyone with the link can add new experiences:

1. Open the Google Sheet
2. Add a new row with the experience details
3. Refresh the app to see the new experience

**Note**: Changes may take a minute or two to appear due to Google's caching. If you don't see changes immediately, try hard refreshing (Ctrl+Shift+R or Cmd+Shift+R).

## Fallback Behavior

If the Google Sheets fetch fails or returns no data, the app will automatically use the experiences defined in `app/data/experiences.ts` as a fallback. This means your app will always work even if there's an issue with the sheet!

## Tips

- Keep the first row as headers - the app skips the first row
- Empty rows are automatically ignored
- If a row is missing required fields (Name, Description, Price, Duration), it will be skipped
- The app fetches data once when the page loads - users need to refresh to see new additions

## Troubleshooting

**"No data from Google Sheets, using fallback experiences"**
- Check that your Sheet ID and GID are correct
- Make sure the sheet is set to "Anyone with the link can view"
- Verify the column order matches the template above

**"Failed to fetch sheet"**
- The sheet might be private - double-check sharing settings
- Check your internet connection
- Open the browser console (F12) for detailed error messages
