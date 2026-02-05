// frontend/api/APIService.js

import axios from 'axios';
import { Platform } from 'react-native';

// Configure API base URL per platform. Adjust the physical device IP as needed.
const DEFAULT_HOST = Platform.OS === 'android' ? '10.0.2.2' : 'localhost';
const API_PORT = '8000';
const API_BASE_URL = `http://${DEFAULT_HOST}:${API_PORT}/api/v1`;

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
    // Log useful error details for debugging network errors
    console.error("Fetch Ads Error:", error?.message ?? error, error?.toJSON ? error.toJSON() : null);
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