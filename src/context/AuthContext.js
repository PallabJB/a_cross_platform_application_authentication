import React, { createContext, useState, useEffect } from 'react';
import { auth, isConfigured } from '../config/firebaseConfig';
import { onAuthStateChanged, signOut, GoogleAuthProvider, signInWithCredential, signInWithPopup } from 'firebase/auth';
import * as Google from 'expo-auth-session/providers/google';
import * as WebBrowser from 'expo-web-browser';
import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

WebBrowser.maybeCompleteAuthSession();

export const AuthContext = createContext({});

const ALLOWED_DOMAIN = 'hbplus.fit';

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Config for native apps & web
    const [request, response, promptAsync] = Google.useAuthRequest({
        webClientId: 'YOUR_WEB_CLIENT_ID.apps.googleusercontent.com',
        iosClientId: 'YOUR_IOS_CLIENT_ID.apps.googleusercontent.com',
        androidClientId: 'YOUR_ANDROID_CLIENT_ID.apps.googleusercontent.com',
    });

    useEffect(() => {
        if (isConfigured) {
            const unsubscribe = onAuthStateChanged(auth, (usr) => {
                if (usr) {
                    const email = usr.email || '';
                    if (email.endsWith(`@${ALLOWED_DOMAIN}`)) {
                        setUser({ ...usr, role: 'User' });
                    } else {
                        userSignOut();
                        setError(`Access restricted. Please login using your official @${ALLOWED_DOMAIN} email.`);
                    }
                } else {
                    setUser(null);
                }
                setLoading(false);
            });
            return unsubscribe;
        } else {
            // Restore mock session
            AsyncStorage.getItem('mockUser').then(data => {
                if (data) {
                    setUser(JSON.parse(data));
                }
                setLoading(false);
            });
        }
    }, []);

    useEffect(() => {
        if (response?.type === 'success' && isConfigured) {
            setLoading(true);
            const { id_token } = response.params;
            const credential = GoogleAuthProvider.credential(id_token);
            signInWithCredential(auth, credential).catch(err => {
                setError(err.message);
                setLoading(false);
            });
        } else if (response?.type === 'error') {
            setError(response.error?.message || 'Authentication failed');
            setLoading(false);
        }
    }, [response]);

    const loginWithGoogle = async (mockEmailStr = null) => {
        setError(null);
        setLoading(true);

        if (isConfigured) {
            if (Platform.OS === 'web') {
                const provider = new GoogleAuthProvider();
                try {
                    const res = await signInWithPopup(auth, provider);
                    const email = res.user.email || '';
                    if (!email.endsWith(`@${ALLOWED_DOMAIN}`)) {
                        await signOut(auth);
                        setError(`Access restricted. Please login using your official domain email.`);
                    } else {
                        setUser({ ...res.user, role: 'User' });
                    }
                } catch (err) {
                    setError(err.message);
                }
                setLoading(false);
            } else {
                promptAsync();
                // Loading spinner is cleared in the response effect
            }
        } else {
            // Mock Login flow
            setTimeout(() => {
                if (!mockEmailStr) {
                    setError('Please enter an email to simulate Google Login.');
                    setLoading(false);
                    return;
                }
                if (mockEmailStr.endsWith(`@${ALLOWED_DOMAIN}`)) {
                    const usr = { email: mockEmailStr, displayName: mockEmailStr.split('@')[0], uid: 'mock_12345', role: 'User' };
                    setUser(usr);
                    AsyncStorage.setItem('mockUser', JSON.stringify(usr));
                } else {
                    setError(`Access restricted. Please login using your official domain email.`);
                }
                setLoading(false);
            }, 1000);
        }
    };

    const userSignOut = async () => {
        if (isConfigured) {
            await signOut(auth);
        } else {
            await AsyncStorage.removeItem('mockUser');
            setUser(null);
        }
    };

    return (
        <AuthContext.Provider value={{
            user, loading, error, setError,
            loginWithGoogle,
            logout: userSignOut,
            isConfigured
        }}>
            {children}
        </AuthContext.Provider>
    )
}
