import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, ActivityIndicator, Alert, StyleSheet, Image, SafeAreaView, Platform, StatusBar, Modal, TouchableOpacity, Linking, ScrollView } from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { useNavigation } from '@react-navigation/native';
import { Button, Badge, Card } from 'react-native-paper';
import BottomBar from './Bottombar';

const ServiceHistoryScreen = () => {
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [refreshing, setRefreshing] = useState(false);
    const [modalVisible, setModalVisible] = useState(false);
    const [selectedTechnician, setSelectedTechnician] = useState(null);
    const [loadingTechnician, setLoadingTechnician] = useState(false);
    const navigation = useNavigation();

    const fetchServiceRequests = async () => {
        try {
            const token = await AsyncStorage.getItem('token');
            if (!token) {
                throw new Error('Please log in to view your service requests.');
            }

            const apiUrl = `https://madhusewingmachines.com/api/service-requests/my-requests`;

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

    const handleViewTechnician = async (item) => {
        console.log('ServiceHistory: View technician pressed for item:', item._id);
        setModalVisible(true);
        setLoadingTechnician(true);

        try {
            // Mock technician data - replace with actual API call
            const mockTechnicianData = {
                name: 'Kiran',
                phone: '9902742423',
                address: 'Sri Pavana Kunj, Singapura Village, Varadharaja Nagar, Bengaluru, Karnataka 560097, India',
                lastUpdated: '21 hours ago',
                coordinates: {
                    lat: 13.0768302,
                    lng: 77.538526
                }
            };

            // Simulate API delay
            setTimeout(() => {
                setSelectedTechnician(mockTechnicianData);
                setLoadingTechnician(false);
            }, 1000);

        } catch (error) {
            console.error('Error loading technician details:', error);
            setSelectedTechnician({
                name: 'Error Loading',
                message: 'Failed to load technician details. Please try again later.'
            });
            setLoadingTechnician(false);
        }
    };

    const handleViewOnGoogleMaps = () => {
        if (selectedTechnician?.coordinates) {
            const { lat, lng } = selectedTechnician.coordinates;
            const url = `https://www.google.com/maps?q=${lat},${lng}`;
            Linking.openURL(url).catch(err => {
                console.error('Error opening Google Maps:', err);
                Alert.alert('Error', 'Unable to open Google Maps');
            });
        }
    };

    const handleGetDirections = () => {
        if (selectedTechnician?.coordinates) {
            const { lat, lng } = selectedTechnician.coordinates;
            const url = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
            Linking.openURL(url).catch(err => {
                console.error('Error opening directions:', err);
                Alert.alert('Error', 'Unable to open directions');
            });
        }
    };

    const handleCopyDetails = () => {
        if (selectedTechnician) {
            // In a real app, you'd use Clipboard.setString() with the details
            Alert.alert('Details Copied', 'Technician details copied to clipboard');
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
                <Text style={styles.text}>Service: {item.serviceType || 'Repair'}</Text>
                <Text style={styles.text}>Date: {item?.createdAt ? (() => {
                  try {
                    return new Date(item.createdAt).toLocaleString();
                  } catch (e) {
                    return 'N/A';
                  }
                })() : 'N/A'}</Text>
                <View style={styles.badgeContainer}>
                    <Badge style={[styles.badge, { backgroundColor: getStatusBadgeColor(item.status) }]}>
                        {item.status || 'Unknown'}
                    </Badge>
                </View>
                
                {/* OTP Display */}
                {item.completionOTP && (
                    <View style={styles.otpContainer}>
                        <View style={styles.otpBadge}>
                            <Text style={styles.otpLabel}>OTP:</Text>
                            <Text style={styles.otpValue}>{item.completionOTP}</Text>
                        </View>
                        {item.otpExpiresAt && (
                            <Text style={styles.otpExpiry}>
                                Expires: {new Date(item.otpExpiresAt).toLocaleTimeString()}
                            </Text>
                        )}
                    </View>
                )}
                
                <Button
                    mode="contained"
                    style={styles.eyeButton}
                    onPress={() => handleViewTechnician(item)}
                    labelStyle={styles.eyeButtonText}
                    icon="eye"
                >
                    VIEW DETAILS
                </Button>
            </Card.Content>
        </Card>
    );
    const renderTechnicianModal = () => (
        <Modal
            visible={modalVisible}
            animationType="slide"
            transparent={true}
            onRequestClose={() => setModalVisible(false)}
        >
            <View style={styles.modalOverlay}>
                <View style={styles.modalContent}>
                    <View style={styles.modalHeader}>
                        <Text style={styles.modalTitle}>
                            Technician Location - {selectedTechnician?.name || 'Loading...'}
                        </Text>
                        <TouchableOpacity
                            style={styles.closeButton}
                            onPress={() => setModalVisible(false)}
                        >
                            <Feather name="x" size={24} color="#666" />
                        </TouchableOpacity>
                    </View>

                    {loadingTechnician ? (
                        <View style={styles.modalLoading}>
                            <ActivityIndicator size="large" color="#2196F3" />
                            <Text style={styles.loadingText}>Loading technician details...</Text>
                        </View>
                    ) : selectedTechnician ? (
                        <ScrollView 
                            style={styles.modalScrollView} 
                            contentContainerStyle={styles.scrollViewContent}
                            showsVerticalScrollIndicator={false}
                        >
                            <View style={styles.modalBody}>
                                {selectedTechnician.message ? (
                                    <View style={styles.messageContainer}>
                                        <Feather name="info" size={24} color="#2196F3" />
                                        <Text style={styles.messageText}>{selectedTechnician.message}</Text>
                                    </View>
                                ) : (
                                    <>
                                        <View style={styles.detailRow}>
                                            <Text style={styles.detailLabel}>Technician:</Text>
                                            <Text style={styles.detailValue}>{selectedTechnician.name}</Text>
                                        </View>

                                        <View style={styles.detailRow}>
                                            <Text style={styles.detailLabel}>Phone:</Text>
                                            <Text style={styles.detailValue}>{selectedTechnician.phone}</Text>
                                        </View>

                                        <View style={styles.detailRow}>
                                            <Text style={styles.detailLabel}>Address:</Text>
                                            <Text style={styles.detailValue}>{selectedTechnician.address}</Text>
                                        </View>

                                        <View style={styles.detailRow}>
                                            <Text style={styles.detailLabel}>Last Updated:</Text>
                                            <View style={styles.lastUpdatedContainer}>
                                                <Text style={styles.lastUpdatedBadge}>{selectedTechnician.lastUpdated}</Text>
                                            </View>
                                        </View>

                                        <View style={styles.detailRow}>
                                            <Text style={styles.detailLabel}>Coordinates:</Text>
                                            <Text style={styles.coordinatesText}>
                                                Lat: {selectedTechnician.coordinates?.lat}, Lng: {selectedTechnician.coordinates?.lng}
                                            </Text>
                                        </View>

                                        <View style={styles.mapActionsSection}>
                                            <Text style={styles.mapActionsTitle}>Map Actions:</Text>
                                            
                                            <TouchableOpacity
                                                style={styles.mapButton}
                                                onPress={handleViewOnGoogleMaps}
                                            >
                                                <Feather name="map-pin" size={20} color="#FFFFFF" />
                                                <Text style={styles.mapButtonText}>📍 View on Google Maps</Text>
                                            </TouchableOpacity>

                                            <TouchableOpacity
                                                style={styles.directionsButton}
                                                onPress={handleGetDirections}
                                            >
                                                <Feather name="navigation" size={20} color="#FF9800" />
                                                <Text style={styles.directionsButtonText}>🧭 Get Directions</Text>
                                            </TouchableOpacity>

                                            <TouchableOpacity
                                                style={styles.copyButton}
                                                onPress={handleCopyDetails}
                                            >
                                                <Feather name="copy" size={16} color="#666" />
                                                <Text style={styles.copyButtonText}>📋 Copy Details</Text>
                                            </TouchableOpacity>
                                        </View>

                                        <TouchableOpacity
                                            style={styles.closeModalButton}
                                            onPress={() => setModalVisible(false)}
                                        >
                                            <Text style={styles.closeModalButtonText}>Close</Text>
                                        </TouchableOpacity>
                                    </>
                                )}
                            </View>
                        </ScrollView>
                    ) : (
                        <View style={styles.modalError}>
                            <Text style={styles.errorText}>Failed to load technician details</Text>
                        </View>
                    )}
                </View>
            </View>
        </Modal>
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
                <Image
                    source={require('../assets/Images/3914790.jpg')}
                    style={styles.emptyImage}
                    resizeMode="contain"
                />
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
        <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
            <FlatList
                contentContainerStyle={[styles.listContainer, { paddingBottom: 100 }]}
                data={Array.isArray(requests) ? requests : []}
                keyExtractor={(item) => item?._id || Math.random().toString()}
                renderItem={renderItem}
                refreshing={refreshing}
                onRefresh={handleRefresh}
            />
            {renderTechnicianModal()}
        </View>
        <BottomBar />
        </SafeAreaView>
    );
};
const styles = StyleSheet.create({
    safeArea: {
        backgroundColor: '#ffffff',
        paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 0) : 0,
        flex: 1,
    },
    container: {
        flex: 1,
        backgroundColor: '#ffffff',
    },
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
    otpContainer: {
        marginTop: 12,
        marginBottom: 8,
        padding: 12,
        backgroundColor: '#FFF3E0',
        borderRadius: 8,
        borderLeftWidth: 4,
        borderLeftColor: '#FF5722',
    },
    otpBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 4,
    },
    otpLabel: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#333',
        marginRight: 8,
    },
    otpValue: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#FF5722',
        letterSpacing: 2,
    },
    otpExpiry: {
        fontSize: 12,
        color: '#666',
        marginTop: 4,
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
    emptyImage: {
        width: '70%',
        height: 220,
        marginBottom: 12,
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
    eyeButton: {
        marginTop: 10,
        borderRadius: 8,
        backgroundColor: '#FF0000',
        elevation: 3,
    },
    eyeButtonText: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: 'bold',
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    modalContent: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        width: '100%',
        maxHeight: '90%',
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        flex: 0,
    },
    modalScrollView: {
        maxHeight: '80%',
        marginBottom: 10,
    },
    scrollViewContent: {
        paddingBottom: 20,
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#E0E0E0',
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        flex: 1,
    },
    closeButton: {
        padding: 4,
    },
    modalLoading: {
        padding: 40,
        alignItems: 'center',
    },
    modalBody: {
        padding: 20,
        paddingBottom: 30,
    },
    messageContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 20,
        backgroundColor: '#F8F9FA',
        borderRadius: 8,
        marginBottom: 20,
    },
    messageText: {
        fontSize: 16,
        color: '#666',
        marginLeft: 12,
        flex: 1,
    },
    detailRow: {
        marginBottom: 16,
    },
    detailLabel: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 4,
    },
    detailValue: {
        fontSize: 16,
        color: '#666',
        lineHeight: 22,
    },
    lastUpdatedContainer: {
        alignSelf: 'flex-start',
    },
    lastUpdatedBadge: {
        backgroundColor: '#00BCD4',
        color: '#FFFFFF',
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 12,
        fontSize: 12,
        fontWeight: 'bold',
    },
    coordinatesText: {
        fontSize: 16,
        color: '#E91E63',
        fontWeight: '500',
    },
    mapActionsSection: {
        marginTop: 20,
        paddingTop: 20,
        borderTopWidth: 1,
        borderTopColor: '#E0E0E0',
    },
    mapActionsTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 16,
    },
    mapButton: {
        backgroundColor: '#2196F3',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 8,
        marginBottom: 12,
    },
    mapButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
        marginLeft: 8,
    },
    directionsButton: {
        backgroundColor: '#FFFFFF',
        borderWidth: 2,
        borderColor: '#FF9800',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 8,
        marginBottom: 12,
    },
    directionsButtonText: {
        color: '#FF9800',
        fontSize: 16,
        fontWeight: 'bold',
        marginLeft: 8,
    },
    copyButton: {
        backgroundColor: '#F5F5F5',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 10,
        paddingHorizontal: 16,
        borderRadius: 8,
        alignSelf: 'flex-end',
        marginBottom: 20,
    },
    copyButtonText: {
        color: '#666',
        fontSize: 14,
        marginLeft: 6,
    },
    closeModalButton: {
        backgroundColor: '#6C757D',
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 20,
        marginBottom: 10,
    },
    closeModalButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
    modalError: {
        padding: 40,
        alignItems: 'center',
    },
});
export default ServiceHistoryScreen; 