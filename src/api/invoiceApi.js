import axios from 'axios';

// Create an axios instance with base configuration
const apiClient = axios.create({
  baseURL: 'http://localhost:8000/api',
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// Request interceptor to add auth token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken'); // Assuming token is stored in localStorage
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle responses and errors globally
apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Handle specific error cases here if needed
    const status = error.response ? error.response.status : 'ERROR';
    const errorMsg = error.response ? JSON.stringify(error.response.data) : error.message;
    console.error(`API Error [${status}]:`, errorMsg);
    return Promise.reject(error);
  }
);

// Invoice API Methods
export const invoiceApi = {
  // Get all invoices
  getInvoices: async (params = {}) => {
    try {
      const response = await apiClient.get('/invoices', { params });
      return response.data;
    } catch (error) {
      throw handleError(error);
    }
  },

  // Get single invoice by ID
  getInvoice: async (id) => {
    try {
      const response = await apiClient.get(`/invoices/${id}`);
      return response.data;
    } catch (error) {
      throw handleError(error);
    }
  },

  // Create new invoice
  createInvoice: async (invoiceData) => {
    try {
      const response = await apiClient.post('/invoices', invoiceData);
      return response.data;
    } catch (error) {
      throw handleError(error);
    }
  },

  // Update existing invoice
  updateInvoice: async (id, invoiceData) => {
    try {
      const response = await apiClient.put(`/invoices/${id}`, invoiceData);
      return response.data;
    } catch (error) {
      throw handleError(error);
    }
  },

  // Record invoice print action
  recordPrint: async (id) => {
    try {
      const response = await apiClient.post(`/invoices/${id}/print`);
      return response.data;
    } catch (error) {
      throw handleError(error);
    }
  },

  // Delete invoice
  deleteInvoice: async (id) => {
    try {
      const response = await apiClient.delete(`/invoices/${id}`);
      return response.data;
    } catch (error) {
      throw handleError(error);
    }
  },
};

// Invoice Items API Methods
export const invoiceItemApi = {
  // Get all invoice items
  getInvoiceItems: async (params = {}) => {
    try {
      const response = await apiClient.get('/invoice-items', { params });
      return response.data;
    } catch (error) {
      throw handleError(error);
    }
  },

  // Get single invoice item by ID
  getInvoiceItem: async (id) => {
    try {
      const response = await apiClient.get(`/invoice-items/${id}`);
      return response.data;
    } catch (error) {
      throw handleError(error);
    }
  },

  // Create new invoice item
  createInvoiceItem: async (itemData) => {
    try {
      const response = await apiClient.post('/invoice-items', itemData);
      return response.data;
    } catch (error) {
      throw handleError(error);
    }
  },

  // Update existing invoice item
  updateInvoiceItem: async (id, itemData) => {
    try {
      const response = await apiClient.put(`/invoice-items/${id}`, itemData);
      return response.data;
    } catch (error) {
      throw handleError(error);
    }
  },

  // Delete invoice item
  deleteInvoiceItem: async (id) => {
    try {
      const response = await apiClient.delete(`/invoice-items/${id}`);
      return response.data;
    } catch (error) {
      throw handleError(error);
    }
  },
};

// Helper function to handle errors consistently
const handleError = (error) => {
  if (error.response) {
    // Server responded with error status
    const { status, data } = error.response;
    
    // Return custom error object with status and message
    return {
      success: false,
      status,
      message: data.message || 'An error occurred',
      errors: data.errors || null,
    };
  } else if (error.request) {
    // Request was made but no response received
    return {
      success: false,
      status: null,
      message: 'Network error: Unable to reach the server',
      errors: null,
    };
  } else {
    // Something else happened
    return {
      success: false,
      status: null,
      message: error.message || 'An unexpected error occurred',
      errors: null,
    };
  }
};

export default apiClient;
