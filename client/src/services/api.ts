import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (email: string, password: string) =>
    api.post('/auth/login', { email, password }),
  
  register: (userData: any) =>
    api.post('/auth/register', userData),
  
  getCurrentUser: () =>
    api.get('/auth/me'),
  
  createDemoAccounts: () =>
    api.post('/auth/create-demo-accounts'),
};

// Users API
export const usersAPI = {
  getAll: () => api.get('/users'),
  getById: (id: string) => api.get(`/users/${id}`),
  create: (userData: any) => api.post('/users', userData),
  update: (id: string, userData: any) => api.put(`/users/${id}`, userData),
  delete: (id: string) => api.delete(`/users/${id}`),
};

// Patients API
export const patientsAPI = {
  getAll: () => api.get('/patients'),
  getById: (id: string) => api.get(`/patients/${id}`),
  create: (patientData: any) => api.post('/patients', patientData),
  update: (id: string, patientData: any) => api.put(`/patients/${id}`, patientData),
  delete: (id: string) => api.delete(`/patients/${id}`),
};

// Appointments API
export const appointmentsAPI = {
  getAll: () => api.get('/appointments'),
  getById: (id: string) => api.get(`/appointments/${id}`),
  getByDoctor: (doctorId: string) => api.get(`/appointments/doctor/${doctorId}`),
  getByPatient: (patientId: string) => api.get(`/appointments/patient/${patientId}`),
  create: (appointmentData: any) => api.post('/appointments', appointmentData),
  update: (id: string, appointmentData: any) => api.put(`/appointments/${id}`, appointmentData),
  delete: (id: string) => api.delete(`/appointments/${id}`),
};

// Medical Records API
export const medicalRecordsAPI = {
  getAll: () => api.get('/medical-records'),
  getById: (id: string) => api.get(`/medical-records/${id}`),
  getByPatient: (patientId: string) => api.get(`/medical-records/patient/${patientId}`),
  create: (recordData: any) => api.post('/medical-records', recordData),
  update: (id: string, recordData: any) => api.put(`/medical-records/${id}`, recordData),
  delete: (id: string) => api.delete(`/medical-records/${id}`),
};

// Medications API
export const medicationsAPI = {
  getAll: () => api.get('/medications'),
  getById: (id: string) => api.get(`/medications/${id}`),
  create: (medicationData: any) => api.post('/medications', medicationData),
  update: (id: string, medicationData: any) => api.put(`/medications/${id}`, medicationData),
  delete: (id: string) => api.delete(`/medications/${id}`),
};

// Billing API
export const billingAPI = {
  getAll: () => api.get('/billing'),
  getById: (id: string) => api.get(`/billing/${id}`),
  getByPatient: (patientId: string) => api.get(`/billing/patient/${patientId}`),
  create: (billingData: any) => api.post('/billing', billingData),
  update: (id: string, billingData: any) => api.put(`/billing/${id}`, billingData),
  delete: (id: string) => api.delete(`/billing/${id}`),
};

export default api;