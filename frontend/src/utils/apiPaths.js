export const API_BASE_URL = "http://localhost:5000/api/v1";

export const API_PATHS = {
  AUTH: {
    LOGIN: `${API_BASE_URL}/auth/login`,
    REGISTER: `${API_BASE_URL}/auth/register`,
    GET_USER_INFO: `${API_BASE_URL}/auth/getUser`,
  },

  DASHBOARD: {
    GET_DATA: `${API_BASE_URL}/dashboard`,
  },

  INCOME: {
    ADD_INCOME: `${API_BASE_URL}/income/add`,
    GET_ALL_INCOME: `${API_BASE_URL}/income/get`,
    DELETE_INCOME: (incomeId) => `${API_BASE_URL}/income/delete/${incomeId}`,
    DOWNLOAD_INCOME: `${API_BASE_URL}/income/download`,
  },

  EXPENSE: {
    ADD_EXPENSE: `${API_BASE_URL}/expense/add`,
    GET_ALL_EXPENSE: `${API_BASE_URL}/expense/get`,
    DELETE_EXPENSE: (expenseId) => `${API_BASE_URL}/expense/delete/${expenseId}`,
    DOWNLOAD_EXPENSE: `${API_BASE_URL}/expense/download`,
  },
  IMAGE:{
    UPLOAD_IMAGE:`${API_BASE_URL}/image/upload`,
  }
};
