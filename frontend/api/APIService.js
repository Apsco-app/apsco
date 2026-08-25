// frontend/api/APIService.js

import axios from 'axios';
import { Platform } from 'react-native';
import { supabase, isSupabaseConfigured } from '../src/config/supabase';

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
  if (!isSupabaseConfigured) {
    console.warn('[Supabase] Missing configuration. Returning empty schools list.');
    return [];
  }

  try {
    const { data, error } = await supabase
      .from('schools')
      .select('id, name, type, contact_email, phone, address, status, is_admissions_open, logo_url, created_at')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error("Fetch Schools Error:", error);
    return [];
  }
};

export const fetchSchoolClasses = async (schoolId) => {
  if (!isSupabaseConfigured) {
    throw new Error('Supabase is not configured. Please set EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY.');
  }

  const { data, error } = await supabase
    .from('classes')
    .select('id, name, capacity, enrolled, accepting_applications, created_at')
    .eq('school_id', schoolId)
    .order('name', { ascending: true });

  if (error) throw error;
  return (data || []).filter((item) => item.accepting_applications !== false);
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
    return {
      isActive: false,
      fee_amount: 0,
      currency: 'UGX',
    };
  } catch (error) {
    console.error("Fee Check Error:", error);
    throw error;
  }
};

export const submitApplication = async (payload) => {
  if (!isSupabaseConfigured) {
    throw new Error('Supabase is not configured. Please set EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY.');
  }

  const { data, error } = await supabase
    .from('applicants')
    .insert(payload)
    .select('id')
    .single();

  if (error) {
    console.error("Submit App Error:", error);
    throw error;
  }

  return { application_id: data?.id };
};

export const fetchUserApplications = async (userId) => {
  if (!isSupabaseConfigured) {
    throw new Error('Supabase is not configured. Please set EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY.');
  }

  const { data, error } = await supabase
    .from('applicants')
    .select('id, status, application_date, full_name, student_email, phone, school_id, class_id, schools(name, logo_url), classes(name)')
    .eq('applicant_user_id', userId)
    .order('application_date', { ascending: false });

  if (error) {
    console.error('Fetch Applications Error:', error);
    throw error;
  }

  return data || [];
};

export default {
  fetchSchools,
  fetchScholarships,
  fetchFeaturedAds,
  fetchSchoolClasses,
  fetchUserApplications,
  checkAdmissionFee,
  submitApplication,
};
