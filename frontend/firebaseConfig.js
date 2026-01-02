// firebaseConfig.js
/**
 * Defensive firebase config loader:
 * - Prefer @react-native-firebase/* if installed
 * - Fall back to firebase/compat if available
 * - Otherwise export a stub that surfaces a clear error at runtime
 */
let auth;
try {
  // react-native-firebase (recommended for RN projects)
  // require() is used so Metro won't error out at static import time if the package isn't installed
  const rnAuth = require('@react-native-firebase/auth');
  auth = rnAuth();
} catch (e1) {
  try {
    // firebase web compat (if the project uses the firebase web SDK)
    const firebase = require('firebase/compat/app');
    require('firebase/compat/auth');
    // If you have a firebase config object, initialize it here.
    // Example:
    // const firebaseConfig = { apiKey: "...", authDomain: "...", ... };
    // if (!firebase.apps.length) firebase.initializeApp(firebaseConfig);
    if (!firebase.apps.length) {
      console.warn('firebase/compat found but no firebaseConfig provided; ensure initialization elsewhere.');
    }
    auth = firebase.auth();
  } catch (e2) {
    // Final fallback: stubbed auth to avoid bundler error; will throw when used.
    auth = {
      currentUser: null,
      async getIdToken() {
        throw new Error(
          'Firebase Auth is not available. Install and configure @react-native-firebase/auth or firebase SDK and initialize it.'
        );
      }
    };
    console.warn('No Firebase implementation found. auth is a stub that will throw when used.');
  }
}

export { auth };
