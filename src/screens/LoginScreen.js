import React, { useContext, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, TextInput, KeyboardAvoidingView, Platform, Dimensions } from 'react-native';
import { AuthContext } from '../context/AuthContext';
import { FontAwesome5 } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function LoginScreen() {
    const { loginWithGoogle, loading, error, isConfigured, setError } = useContext(AuthContext);
    const [mockEmail, setMockEmail] = useState('');

    const handleLogin = () => {
        // If not configured, we simulate with the text input value to show domain filtering
        if (!isConfigured && !mockEmail) {
            setError("Please provide an email to simulate testing domain validation.");
            return;
        }
        loginWithGoogle(isConfigured ? null : mockEmail);
    };

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <View style={styles.card}>
                <View style={styles.header}>
                    <View style={styles.iconContainer}>
                        <FontAwesome5 name="shield-alt" size={40} color="#8cd3ff" />
                    </View>
                    <Text style={styles.title}>Secure Portal</Text>
                    <Text style={styles.subtitle}>Authorized personnel only</Text>
                </View>

                {error && (
                    <View style={styles.errorContainer}>
                        <Text style={styles.errorText}>{error}</Text>
                    </View>
                )}

                {!isConfigured && (
                    <View style={styles.inputContainer}>
                        <Text style={styles.mockTitle}>Demo Mode</Text>
                        <Text style={styles.mockDesc}>Firebase isn't configured. Enter an email to test domain validation logic.</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="e.g. example@hbplus.fit"
                            placeholderTextColor="#A3A3A3"
                            value={mockEmail}
                            onChangeText={(text) => {
                                setMockEmail(text);
                                if (error) setError(null);
                            }}
                            autoCapitalize="none"
                            keyboardType="email-address"
                        />
                    </View>
                )}

                <TouchableOpacity
                    style={styles.googleButton}
                    onPress={handleLogin}
                    disabled={loading}
                >
                    {loading ? (
                        <ActivityIndicator color="#141414" />
                    ) : (
                        <>
                            <FontAwesome5 name="google" size={18} color="#141414" />
                            <Text style={styles.googleButtonText}>
                                {isConfigured ? "Login with Google" : "Login with Google"}
                            </Text>
                        </>
                    )}
                </TouchableOpacity>

                <Text style={styles.footerText}>
                    Protected by enterprise grade security. Restricting to <Text style={styles.boldText}>@hbplus.fit</Text>
                </Text>
            </View>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#141414',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    card: {
        width: '100%',
        maxWidth: 400,
        backgroundColor: '#202020',
        borderRadius: 24,
        padding: 32,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.5,
        shadowRadius: 20,
        elevation: 10,
        borderWidth: 1,
        borderColor: '#3D3D3D'
    },
    header: {
        alignItems: 'center',
        marginBottom: 32,
    },
    iconContainer: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: 'rgba(140, 211, 255, 0.15)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
    },
    title: {
        fontSize: 28,
        fontWeight: '800',
        color: '#F5F5F7',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 15,
        color: '#B3B3B7',
        textAlign: 'center',
    },
    errorContainer: {
        backgroundColor: 'rgba(217, 83, 79, 0.1)',
        borderLeftWidth: 4,
        borderLeftColor: '#D9534F',
        padding: 16,
        borderRadius: 8,
        marginBottom: 24,
    },
    errorText: {
        color: '#E06C68',
        fontSize: 14,
        fontWeight: '500',
        lineHeight: 20,
    },
    inputContainer: {
        marginBottom: 24,
        backgroundColor: '#141414',
        padding: 16,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#3D3D3D',
    },
    mockTitle: {
        color: '#E5E4E2',
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 4,
    },
    mockDesc: {
        color: '#A3A3A3',
        fontSize: 12,
        marginBottom: 12,
        lineHeight: 18,
    },
    input: {
        backgroundColor: '#202020',
        color: '#F5F5F7',
        borderWidth: 1,
        borderColor: '#3D3D3D',
        borderRadius: 8,
        padding: 12,
        fontSize: 15,
    },
    googleButton: {
        backgroundColor: '#8cd3ff',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 16,
        borderRadius: 12,
        gap: 12,
    },
    googleButtonText: {
        color: '#141414',
        fontSize: 16,
        fontWeight: '700',
    },
    footerText: {
        color: '#8E8E93',
        fontSize: 13,
        textAlign: 'center',
        marginTop: 24,
        lineHeight: 20,
    },
    boldText: {
        color: '#8cd3ff',
        fontWeight: '700',
    }
});
