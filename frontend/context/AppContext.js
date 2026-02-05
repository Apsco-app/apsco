import React, { createContext, useContext, useState, useEffect } from 'react';
import { isSupabaseConfigured, supabase } from '../src/config/supabase'; // Adjust this path to your supabase client

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [language, setLanguage] = useState('English'); // Default

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setLoading(false);
      return undefined;
    }
    // Listen for Auth changes (Login/Logout)
    const { data: authListener } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (session?.user) {
        fetchProfile(session.user.id);
      } else {
        setProfile(null);
        setLoading(false);
      }
    });

    return () => authListener.subscription.unsubscribe();
  }, []);

  const fetchProfile = async (userId) => {
    if (!isSupabaseConfigured) return;
    const { data, error } = await supabase
      .from('profiles')
      .select('*, schools(name)') // Joins with your schools table
      .eq('id', userId)
      .single();

    if (!error) {
      setProfile(data);
    }
    setLoading(false);
  };

  // Professional Update Function (Real-time update)
  const updateProfile = async (updates) => {
    const { error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', profile.id);
    
    if (!error) setProfile({ ...profile, ...updates });
    return { error };
  };

  return (
    <AppContext.Provider value={{ 
      profile, setProfile, 
      isDarkMode, setIsDarkMode, 
      language, setLanguage,
      updateProfile, loading 
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
