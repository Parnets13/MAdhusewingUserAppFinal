import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, ActivityIndicator, Alert, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { useNavigation } from '@react-navigation/native';
import { Button, Badge, Card } from 'react-native-paper';

const ServiceHistoryScreen = () => {
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [refreshing, setRefreshing] = useState(false);
    const navigation = useNavigation();

    const fetchServiceRequests = async () => {
        try {
            const token = await AsyncStorage.getItem('token');
            if (!token) {
                throw new Error('Please log in to view your service requests.');
            }

            const apiUrl = `https://madhu-backend.onrender.com/api/service-requests/my-requests`;

            const response = await axios.get(apiUrl, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'application/json',
                },
            });

            console.log('API Response:', response.data); // Debugging log

            if (response.data.success) {
                setRequests(response.data.data);
            } else {
                throw new Error(response.data.message || 'Failed to fetch service requests');
            }
        } catch (err) {
            console.error('Error:', err.response?.data || err.message); // More detailed error logging
            let message = 'Failed to load service requests';

            if (err.response?.status === 401) {
                message = 'Session expired. Please log in again.';
                await AsyncStorage.removeItem('token');
                navigation.navigate('Login');
            } else {
                message = err.response?.data?.message || err.message || message;
            }

            setError(message);
            return []; // Return empty array on error
        }
    };

    const handleRefresh = async () => {
        setRefreshing(true);
        try {
            await fetchServiceRequests();
        } catch (error) {
            console.error('Refresh error:', error);
        } finally {
            setRefreshing(false);
        }
    };

    useEffect(() => {
        const loadData = async () => {
            setLoading(true);
            await fetchServiceRequests();
            setLoading(false);
        };
        loadData();
    }, []);

    const getStatusBadgeColor = (status) => {
        switch ((status || '').toLowerCase()) {
            case 'pending':
                return '#ffc107'; // yellow
            case 'assigned':
                return '#6f42c1'; // purple
            case 'in progress':
                return '#0d6efd'; // blue
            case 'completed':
                return '#198754'; // green
            case 'rejected':
            case 'cancelled':
                return '#dc3545'; // red
            default:
                return '#6c757d'; // gray
        }
    };

    const renderItem = ({ item }) => (
        <Card style={styles.card} mode="outlined">
            <Card.Content>
                <Text style={styles.title}>Request ID: {item._id?.substring(18, 24).toUpperCase() || 'N/A'}</Text>
                <Text style={styles.text}>Service: {item.serviceType || 'Unknown'}</Text>
                <Text style={styles.text}>Date: {item.createdAt ? new Date(item.createdAt).toLocaleString() : 'N/A'}</Text>
                <View style={styles.badgeContainer}>
                    <Badge style={[styles.badge, { backgroundColor: getStatusBadgeColor(item.status) }]}>
                        {item.status || 'Unknown'}
                    </Badge>
                </View>
                {/* <Button
                    mode="contained"
                    style={styles.button}
                    onPress={() => navigation.navigate('ServiceDetails', { id: item._id })}
                    disabled={!item._id}
                    labelStyle={styles.buttonText}
                >
                    View Details
                </Button> */}
            </Card.Content>
        </Card>
    );

    if (loading && !refreshing) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#6200ee" />
                <Text style={styles.loadingText}>Loading service requests...</Text>
            </View>
        );
    }

    if (error) {
        return (
            <View style={styles.center}>
                <Text style={styles.errorText}>{error}</Text>
                {error.includes('login') && (
                    <Button
                        mode="contained"
                        onPress={() => navigation.navigate('Login')}
                        style={styles.loginButton}
                        labelStyle={styles.buttonText}
                    >
                        Go to Login
                    </Button>
                )}
                <Button
                    mode="outlined"
                    onPress={handleRefresh}
                    style={styles.refreshButton}
                    labelStyle={styles.buttonText}
                >
                    Refresh
                </Button>
            </View>
        );
    }

    if (!loading && requests.length === 0) {
        return (
            <View style={styles.center}>
                <Text style={styles.emptyText}>No service requests found.</Text>
                <Button
                    mode="contained"
                    onPress={() => navigation.navigate('Services')}
                    style={styles.serviceButton}
                    labelStyle={styles.buttonText}
                >
                    Request a Service
                </Button>
                <Button
                    mode="outlined"
                    onPress={handleRefresh}
                    style={styles.refreshButton}
                    labelStyle={styles.buttonText}
                >
                    Refresh
                </Button>
            </View>
        );
    }

    return (
        <FlatList
            contentContainerStyle={styles.listContainer}
            data={requests}
            keyExtractor={(item) => item._id}
            renderItem={renderItem}
            refreshing={refreshing}
            onRefresh={handleRefresh}
        />
    );
};

const styles = StyleSheet.create({
    center: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
    },
    listContainer: {
        padding: 10,
    },
    card: {
        marginBottom: 15,
        elevation: 2,
    },
    title: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 5,
    },
    text: {
        fontSize: 14,
        marginBottom: 3,
    },
    badgeContainer: {
        alignSelf: 'flex-start',
        marginVertical: 8,
    },
    badge: {
        paddingHorizontal: 10,
        paddingVertical: 3,
        borderRadius: 10,
    },
    button: {
        marginTop: 10,
        borderRadius: 5,
    },
    buttonText: {
        color: 'white',
        fontSize: 14,
    },
    errorText: {
        color: '#dc3545',
        fontSize: 16,
        textAlign: 'center',
        marginBottom: 15,
    },
    emptyText: {
        fontSize: 16,
        fontWeight: '500',
        marginBottom: 15,
    },
    loadingText: {
        marginTop: 10,
        fontSize: 14,
    },
    loginButton: {
        marginTop: 10,
        borderRadius: 5,
        backgroundColor: '#0d6efd',
    },
    serviceButton: {
        marginTop: 10,
        borderRadius: 5,
        backgroundColor: '#198754',
    },
    refreshButton: {
        marginTop: 10,
        borderRadius: 5,
        borderColor: '#6c757d',
    },
});

export default ServiceHistoryScreen;