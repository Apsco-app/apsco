// frontend/api/APIService.js

import axios from 'axios';

// Ensure this matches your computer's IP as configured in previous steps
const API_BASE_URL = 'http://192.168.56.1:8000/api/v1'; 

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// --- NEW DATA FETCHING FUNCTIONS ---

export const fetchSchools = async () => {
  try {
    const response = await api.get('/schools');
    return response.data;
  } catch (error) {
    console.error("Fetch Schools Error:", error);
    return []; // Return empty array on fail to prevent crash
  }
};

export const fetchScholarships = async () => {
  try {
    const response = await api.get('/scholarships');
    return response.data;
  } catch (error) {
    console.error("Fetch Scholarships Error:", error);
    return [];
  }
};

export const fetchFeaturedAds = async () => {
  try {
    const response = await api.get('/ads');
    return response.data;
  } catch (error) {
    console.error("Fetch Ads Error:", error);
    return [];
  }
};

// --- EXISTING FUNCTIONS ---

export const checkAdmissionFee = async (schoolId, className) => {
  try {
    const response = await api.get('/fees/check', {
      params: { school_id: schoolId, class_name: className }
    });
    return response.data;
  } catch (error) {
    console.error("Fee Check Error:", error);
    throw error;
  }
};

export const submitApplication = async (payload) => {
  try {
    const response = await api.post('/applications/submit', payload);
    return response.data;
  } catch (error) {
    console.error("Submit App Error:", error);
    throw error;
  }
};

export default {
  fetchSchools,
  fetchScholarships,
  fetchFeaturedAds,
  checkAdmissionFee,
  submitApplication,
};