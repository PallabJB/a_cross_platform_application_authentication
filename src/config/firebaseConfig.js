import { initializeApp } from 'firebase/app';
import { getAuth, initializeAuth, getReactNativePersistence } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

const firebaseConfig = {
    apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID
};

const isConfigured = Boolean(
    firebaseConfig.apiKey &&
    typeof firebaseConfig.apiKey === 'string' &&
    firebaseConfig.apiKey.trim().length > 0 &&
    firebaseConfig.apiKey !== 'YOUR_API_KEY'
);

export let app;
export let auth;

if (isConfigured) {
    app = initializeApp(firebaseConfig);
    // Persist session only if configured
    if (Platform.OS === 'web') {
        auth = getAuth(app);
    } else {
        auth = initializeAuth(app, {
            // Check if getReactNativePersistence exists to avoid TypeError if Metro resolves it poorly
            persistence: getReactNativePersistence ? getReactNativePersistence(AsyncStorage) : undefined
        });
    }
} else {
    console.warn("Firebase config not found! Falling back to Mock authentication for testing domain restriction.");
}

export { isConfigured };
