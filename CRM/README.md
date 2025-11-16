# CRM with Excel Integration

A professional Customer Relationship Management system with real-time Excel integration.

## Features

- **Excel Integration**: Data automatically syncs with Google Sheets/Excel
- **Real-time Updates**: Changes are immediately saved to Excel
- **CRUD Operations**: Create, Read, Update, Delete customers
- **Search & Filter**: Advanced filtering by name, company, email, and stage
- **Responsive Design**: Works on desktop and mobile devices
- **Professional UI**: Clean, Excel-like interface

## Excel Setup Instructions

### Step 1: Create Google Sheet
1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet
3. Add these column headers in row 1:
   - A1: `id`
   - B1: `name`
   - C1: `company`
   - D1: `email`
   - E1: `phone`
   - F1: `stage`
   - G1: `owner`
   - H1: `value`
   - I1: `createdDate`

### Step 2: Setup SheetDB
1. Go to [SheetDB.io](https://sheetdb.io)
2. Sign up for a free account
3. Create a new API from your Google Sheet
4. Copy the API URL (looks like: `https://sheetdb.io/api/v1/YOUR_SHEET_ID`)

### Step 3: Configure the App
1. Open `src/services/excelService.ts`
2. Replace `YOUR_SHEET_ID` with your actual SheetDB API URL:
   ```typescript
   const SHEET_API_URL = 'https://sheetdb.io/api/v1/YOUR_ACTUAL_SHEET_ID';
   ```

### Step 4: Share Access (Optional)
- Share your Google Sheet with team members
- They can view/edit data directly in Excel/Google Sheets
- Changes sync automatically with the web app

## Usage

### Adding Customers
1. Click "Add Customer" button
2. Fill in the form
3. Data automatically saves to Excel

### Editing Customers
1. Click the edit icon (pencil) in any row
2. Modify the information
3. Changes sync to Excel immediately

### Viewing Details
1. Click the view icon (eye) to see full customer details
2. Modal shows all information in a clean format

### Excel Sync
- **Refresh**: Loads latest data from Excel
- **Sync Excel**: Pushes all local changes to Excel
- **Auto-sync**: All CRUD operations automatically sync

## API Endpoints Used

- `GET /api/v1/YOUR_SHEET_ID` - Fetch all customers
- `POST /api/v1/YOUR_SHEET_ID` - Add new customer
- `PATCH /api/v1/YOUR_SHEET_ID/id/{id}` - Update customer
- `DELETE /api/v1/YOUR_SHEET_ID/id/{id}` - Delete customer
- `PUT /api/v1/YOUR_SHEET_ID/all` - Bulk sync all data

## Fallback System

If Excel API is unavailable:
- Data falls back to localStorage
- App continues to function normally
- Manual sync available when connection restored

## Development

```bash
npm install
npm run dev
```

## Production Deployment

The app works with any hosting service. Excel integration works from any domain once properly configured.

## Troubleshooting

### Excel Not Syncing
1. Check your SheetDB API URL
2. Verify Google Sheet permissions
3. Check browser console for errors
4. Use "Sync Excel" button to force sync

### Data Not Loading
1. Click "Refresh" to reload from Excel
2. Check internet connection
3. Verify SheetDB service status

## Security Notes

- SheetDB provides secure API access
- No sensitive data exposed in frontend
- Google Sheets permissions control access
- HTTPS encryption for all API calls