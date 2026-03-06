import React, { useContext } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, Dimensions, Platform } from 'react-native';
import { AuthContext } from '../context/AuthContext';
import { FontAwesome5, Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function DashboardScreen() {
    const { user, logout } = useContext(AuthContext);

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                {/* Header */}
                <View style={styles.header}>
                    <View>
                        <Text style={styles.welcomeText}>Welcome back,</Text>
                        <Text style={styles.nameText}>{user?.displayName || "User"}</Text>
                    </View>
                    <TouchableOpacity onPress={logout} style={styles.logoutButton}>
                        <Ionicons name="log-out-outline" size={24} color="#D9534F" />
                    </TouchableOpacity>
                </View>

                {/* Dashboard Content */}
                <View style={styles.content}>
                    <View style={styles.statsCard}>
                        <View style={styles.statHeader}>
                            <FontAwesome5 name="check-circle" size={24} color="#8cd3ff" />
                            <View style={styles.roleBadgeContainer}>
                                <Text style={styles.roleBadge}>{user?.role || 'User'}</Text>
                            </View>
                        </View>
                        <Text style={styles.statTitle}>Access Granted</Text>
                        <Text style={styles.statDesc}>
                            Your official email <Text style={{ color: '#F5F5F7' }}>{user?.email}</Text> has been successfully verified against the HB Plus domain policy.
                        </Text>
                    </View>

                    <View style={styles.grid}>
                        <View style={styles.gridItem}>
                            <Ionicons name="folder-open" size={32} color="#BCC6CC" />
                            <Text style={styles.gridItemTitle}>Projects</Text>
                        </View>
                        <View style={styles.gridItem}>
                            <Ionicons name="people" size={32} color="#CD7F32" />
                            <Text style={styles.gridItemTitle}>Directory</Text>
                        </View>
                        <View style={styles.gridItem}>
                            <Ionicons name="settings" size={32} color="#8A8D8F" />
                            <Text style={styles.gridItemTitle}>Settings</Text>
                        </View>
                        <View style={styles.gridItem}>
                            <Ionicons name="bar-chart" size={32} color="#8cd3ff" />
                            <Text style={styles.gridItemTitle}>Analytics</Text>
                        </View>
                    </View>
                </View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#141414',
        paddingTop: Platform.OS === 'android' ? 25 : 0
    },
    container: {
        flex: 1,
        padding: 24,
        maxWidth: 800,
        width: '100%',
        alignSelf: 'center',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 40,
        marginTop: 20,
    },
    welcomeText: {
        color: '#A3A3A3',
        fontSize: 16,
    },
    nameText: {
        color: '#F5F5F7',
        fontSize: 28,
        fontWeight: 'bold',
        marginTop: 4,
    },
    logoutButton: {
        backgroundColor: 'rgba(217, 83, 79, 0.1)',
        padding: 12,
        borderRadius: 12,
    },
    content: {
        flex: 1,
    },
    statsCard: {
        backgroundColor: '#202020',
        borderRadius: 20,
        padding: 24,
        marginBottom: 24,
        borderWidth: 1,
        borderColor: '#3D3D3D'
    },
    statHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    roleBadgeContainer: {
        backgroundColor: 'rgba(140, 211, 255, 0.15)',
        paddingHorizontal: 16,
        paddingVertical: 6,
        borderRadius: 20,
    },
    roleBadge: {
        color: '#8cd3ff',
        fontSize: 13,
        fontWeight: 'bold',
    },
    statTitle: {
        color: '#F5F5F7',
        fontSize: 20,
        fontWeight: '700',
        marginBottom: 8,
    },
    statDesc: {
        color: '#B3B3B7',
        fontSize: 15,
        lineHeight: 22,
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 16,
        justifyContent: 'space-between'
    },
    gridItem: {
        backgroundColor: '#202020',
        width: width > 500 ? '23%' : '47%',
        aspectRatio: 1,
        borderRadius: 20,
        padding: 20,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#3D3D3D'
    },
    gridItemTitle: {
        color: '#E5E4E2',
        marginTop: 12,
        fontSize: 15,
        fontWeight: '600'
    }
});
