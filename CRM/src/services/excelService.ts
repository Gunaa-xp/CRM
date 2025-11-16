// Excel Service using SheetDB API for Google Sheets integration
const SHEET_API_URL = 'https://sheetdb.io/api/v1/jdqkxebo2or10'; // Replace with your SheetDB URL

// Check if API is configured
const isApiConfigured = () => {
  return SHEET_API_URL && !SHEET_API_URL.includes('YOUR_SHEET_ID');
};

export interface ExcelCustomer {
  id: bigint;
  name: string;
  company: string;
  email: string;
  phone: string;
  stage: string;
  owner: string;
  value: number;
  createdDate: string;
}

// Fetch all customers from Excel sheet
export const fetchCustomersFromExcel = async (): Promise<ExcelCustomer[]> => {
  try {
    // If API is not configured, fall back to localStorage immediately
    if (!isApiConfigured()) {
      console.warn('Excel API not configured. Using localStorage fallback.');
      const stored = localStorage.getItem('crm_customers');
      return stored ? JSON.parse(stored) : [];
    }

    const response = await fetch(SHEET_API_URL, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.warn('Excel API unavailable. Using localStorage fallback:', error);
    // Fallback to localStorage if Excel API fails
    const stored = localStorage.getItem('crm_customers');
    return stored ? JSON.parse(stored) : [];
  }
};

// Add new customer to Excel sheet
export const addCustomerToExcel = async (customer: ExcelCustomer): Promise<boolean> => {
  try {
    // If API is not configured, skip Excel sync
    if (!isApiConfigured()) {
      console.warn('Excel API not configured. Skipping Excel sync.');
      return false;
    }

    const response = await fetch(SHEET_API_URL, {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        data: [customer]
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return true;
  } catch (error) {
    console.warn('Failed to add customer to Excel. Data saved locally:', error);
    return false;
  }
};

// Update customer in Excel sheet
export const updateCustomerInExcel = async (customer: ExcelCustomer): Promise<boolean> => {
  try {
    // If API is not configured, skip Excel sync
    if (!isApiConfigured()) {
      console.warn('Excel API not configured. Skipping Excel sync.');
      return false;
    }

    const response = await fetch(`${SHEET_API_URL}/id/${customer.id}`, {
      method: 'PATCH',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        data: customer
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return true;
  } catch (error) {
    console.warn('Failed to update customer in Excel. Data saved locally:', error);
    return false;
  }
};

// Delete customer from Excel sheet
export const deleteCustomerFromExcel = async (customerId: bigint): Promise<boolean> => {
  try {
    // If API is not configured, skip Excel sync
    if (!isApiConfigured()) {
      console.warn('Excel API not configured. Skipping Excel sync.');
      return false;
    }

    const response = await fetch(`${SHEET_API_URL}/id/${customerId}`, {
      method: 'DELETE',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return true;
  } catch (error) {
    console.warn('Failed to delete customer from Excel. Data removed locally:', error);
    return false;
  }
};

// Sync local data with Excel (backup method)
export const syncWithExcel = async (customers: ExcelCustomer[]): Promise<void> => {
  try {
    // If API is not configured, skip Excel sync
    if (!isApiConfigured()) {
      console.warn('Excel API not configured. Cannot sync with Excel.');
      return;
    }

    // Clear existing data and upload all customers
    const response = await fetch(`${SHEET_API_URL}/all`, {
      method: 'PUT',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        data: customers
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    console.log('Data synced with Excel successfully');
  } catch (error) {
    console.warn('Failed to sync with Excel:', error);
  }
};