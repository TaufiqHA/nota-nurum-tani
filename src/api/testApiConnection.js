import { invoiceApi } from './invoiceApi';

/**
 * Test function to verify API connection
 */
export const testApiConnection = async () => {
  try {
    console.log('Testing API connection...');
    
    // Try to fetch invoices (with minimal params)
    const response = await invoiceApi.getInvoices({ page: 1, per_page: 1 });
    
    console.log('API Connection Successful!');
    console.log('Sample response:', {
      totalInvoices: response.meta?.total,
      currentPage: response.meta?.current_page,
      dataCount: response.data?.length
    });
    
    return { success: true, data: response };
  } catch (error) {
    console.error('API Connection Failed:', error);
    return { success: false, error: error.message };
  }
};

/**
 * Utility function to check if user is authenticated
 */
export const checkAuthStatus = () => {
  const token = localStorage.getItem('authToken');
  if (!token) {
    console.warn('No authentication token found in localStorage');
    return false;
  }
  
  // Simple check: token exists and is not empty
  return token.trim() !== '';
};