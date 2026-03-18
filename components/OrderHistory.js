import React, { useEffect, useState } from "react";
import { View, Text, FlatList, ActivityIndicator, StyleSheet, TouchableOpacity, SafeAreaView, Platform, StatusBar, Modal, TextInput, Alert, ScrollView, Linking } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { useNavigation } from "@react-navigation/native";
import Icon from "react-native-vector-icons/MaterialIcons";
import BottomBar from "./Bottombar";

const OrderHistoryScreen = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [showReviewModal, setShowReviewModal] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [reviewData, setReviewData] = useState({
        rating: 5,
        review: '',
        location: ''
    });
    const [submitting, setSubmitting] = useState(false);
    const [embroideryIds, setEmbroideryIds] = useState(new Set());
    const navigation = useNavigation();

    // Fetch embroidery design IDs once so we can identify them in old orders
    useEffect(() => {
        axios.get('https://madhusewingmachines.com/api/embroidery-designs')
            .then(res => {
                const designs = res.data?.data || res.data || [];
                setEmbroideryIds(new Set(designs.map(d => d._id)));
            })
            .catch(() => {});
    }, []);

    const isEmbroideryItem = (cartItem) =>
        cartItem.type === 'embroidery-design' ||
        cartItem.selectedMachines?.length > 0 ||
        embroideryIds.has(String(cartItem.productId));

    const fetchOrders = async () => {
        try {
            setLoading(true);
            setError(null);

            const token = await AsyncStorage.getItem("token");
            if (!token) throw new Error("Please log in to view your orders.");

            const response = await axios.get("https://madhusewingmachines.com/api/orders/my-orders", {
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json",
                },
            });

            if (response.data.success) {
                setOrders(response.data.data);
            } else {
                throw new Error(response.data.message || "Failed to fetch orders");
            }
        } catch (err) {
            let errorMessage = "Failed to load orders";
            if (err.response?.status === 401) {
                errorMessage = "Session expired. Please log in again.";
                await AsyncStorage.removeItem("token");
                navigation.navigate("Login");
            } else {
                errorMessage = err.message || errorMessage;
            }
            setError(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    const handleReviewClick = (product, order) => {
        console.log('Selected product for review:', product);
        console.log('Order:', order);
        setSelectedProduct(product);
        setSelectedOrder(order);
        setShowReviewModal(true);
        setReviewData({
            rating: 5,
            review: '',
            location: ''
        });
    };

    const handleReviewSubmit = async () => {
        if (!reviewData.review.trim()) {
            Alert.alert('Error', 'Please write a review');
            return;
        }

        setSubmitting(true);
        try {
            const token = await AsyncStorage.getItem("token");
            const userId = await AsyncStorage.getItem("userId");

            // Try stored user object first, fallback to profile API
            let userName = 'Anonymous';
            let userIdValue = userId;
            const userStr = await AsyncStorage.getItem("user");
            if (userStr) {
                const user = JSON.parse(userStr);
                userName = user.name || 'Anonymous';
                userIdValue = user._id || userId;
            } else if (userId) {
                // Fetch name from profile
                try {
                    const profileRes = await axios.post(
                        'https://madhusewingmachines.com/api/auth/profile',
                        { userId },
                        { headers: { Authorization: `Bearer ${token}` } }
                    );
                    userName = profileRes.data?.name || 'Anonymous';
                } catch (_) {}
            }

            const response = await axios.post(
                "https://madhusewingmachines.com/api/product-reviews",
                {
                    name: userName,
                    location: reviewData.location || 'India',
                    review: reviewData.review,
                    rating: reviewData.rating,
                    productId: selectedProduct.productId,
                    orderId: selectedOrder._id,
                    userId: userIdValue || null,
                    verified: true
                },
                {
                    headers: {
                        "Authorization": `Bearer ${token}`,
                        "Content-Type": "application/json"
                    },
                }
            );

            console.log('Review response:', response.data);
            Alert.alert('Success', 'Review submitted successfully! Thank you for your feedback.');
            setShowReviewModal(false);
            setSelectedProduct(null);
            setSelectedOrder(null);
        } catch (error) {
            console.error('Error submitting review:', error);
            Alert.alert('Error', error.response?.data?.message || 'Failed to submit review. Please try again.');
        } finally {
            setSubmitting(false);
        }
    };

    const renderItem = ({ item }) => (
        <View style={styles.orderCard}>
            <View style={styles.row}>
                <Icon name="receipt-long" size={20} color="#555" />
                <Text style={styles.orderText}> Order ID: <Text style={styles.bold}>{item?._id && typeof item._id === 'string' ? item._id.slice(-6).toUpperCase() : 'N/A'}</Text></Text>
            </View>
            <View style={styles.row}>
                <Icon name="calendar-today" size={20} color="#555" />
                <Text style={styles.orderText}> Date: <Text style={styles.bold}>{item?.createdAt ? new Date(item.createdAt).toLocaleString() : 'N/A'}</Text></Text>
            </View>
            
            {/* Cart Items */}
            <View style={styles.itemsContainer}>
                <Text style={styles.itemsLabel}>Items:</Text>
                {item?.cartItems?.map((cartItem, index) => {
                    return (
                    <View key={index} style={styles.cartItemRow}>
                        <Text style={styles.cartItemText}>
                            • {cartItem.name} (x{cartItem.quantity})
                        </Text>
                        <View style={styles.cartItemActions}>
                            {isEmbroideryItem(cartItem) && cartItem.productId && (
                                <TouchableOpacity
                                    style={[styles.actionButton, styles.downloadButton]}
                                    onPress={() => Linking.openURL(
                                        `https://madhusewingmachines.com/api/embroidery-designs/${cartItem.productId}/download`
                                    )}
                                >
                                    <Icon name="download" size={14} color="#fff" />
                                    <Text style={styles.actionButtonText}>Download</Text>
                                </TouchableOpacity>
                            )}
                            {item.status === 'Delivered' && (
                                <TouchableOpacity
                                    style={[styles.actionButton, styles.reviewButton]}
                                    onPress={() => handleReviewClick(cartItem, item)}
                                >
                                    <Icon name="star" size={14} color="#fff" />
                                    <Text style={styles.actionButtonText}>Review</Text>
                                </TouchableOpacity>
                            )}
                        </View>
                    </View>
                    );
                })}
            </View>

            <View style={styles.row}>
                <Icon name="local-shipping" size={20} color="#555" />
                <Text style={styles.orderText}> Status: 
                    <Text style={[styles.statusBadge, item.status === "Delivered" ? styles.delivered : styles.pending]}>
                        {item.status}
                    </Text>
                </Text>
            </View>
            <View style={styles.row}>
                <Icon name="payments" size={20} color="#555" />
                <Text style={styles.orderText}> Total: ₹<Text style={styles.bold}>{typeof item?.total === 'number' ? item.total.toFixed(2) : '0.00'}</Text></Text>
            </View>
        </View>
    );

    if (loading) {
        return (
            <View style={styles.centered}>
                <ActivityIndicator size="large" color="#007bff" />
                <Text style={styles.loadingText}>Loading orders...</Text>
            </View>
        );
    }

    if (error) {
        return (
            <View style={styles.centered}>
                <Text style={styles.errorText}>{error}</Text>
                {error.includes("login") && (
                    <TouchableOpacity onPress={() => navigation.navigate("Login")}>
                        <Text style={styles.loginButton}>Go to Login</Text>
                    </TouchableOpacity>
                )}
            </View>
        );
    }

    if (orders.length === 0) {
        return (
            <View style={styles.centered}>
                <Text style={styles.noOrdersText}>No orders found.</Text>
                <TouchableOpacity style={styles.shopButton} onPress={() => navigation.navigate("HomeScreen")}>
                    <Text style={styles.shopButtonText}>Start Shopping</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
            <Text style={styles.header}>🛒 Your Orders</Text>
            <FlatList
                data={Array.isArray(orders) ? orders : []}
                keyExtractor={(item) => item?._id || Math.random().toString()}
                renderItem={renderItem}
                contentContainerStyle={styles.listContainer}
                showsVerticalScrollIndicator={false}
            />

            {/* Review Modal */}
            <Modal
                visible={showReviewModal}
                animationType="slide"
                transparent={true}
                onRequestClose={() => setShowReviewModal(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <ScrollView showsVerticalScrollIndicator={false}>
                            <View style={styles.modalHeader}>
                                <Text style={styles.modalTitle}>Write a Review</Text>
                                <TouchableOpacity onPress={() => setShowReviewModal(false)}>
                                    <Icon name="close" size={24} color="#333" />
                                </TouchableOpacity>
                            </View>

                            {selectedProduct && (
                                <View style={styles.productInfo}>
                                    <Text style={styles.productName}>{selectedProduct.name}</Text>
                                    <Text style={styles.productSubtext}>Share your experience with this product</Text>
                                </View>
                            )}

                            {/* Rating */}
                            <View style={styles.formGroup}>
                                <Text style={styles.label}>Rating</Text>
                                <View style={styles.starsContainer}>
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <TouchableOpacity
                                            key={star}
                                            onPress={() => setReviewData({...reviewData, rating: star})}
                                        >
                                            <Icon
                                                name="star"
                                                size={40}
                                                color={star <= reviewData.rating ? '#ffc107' : '#e0e0e0'}
                                            />
                                        </TouchableOpacity>
                                    ))}
                                </View>
                                <Text style={styles.ratingText}>{reviewData.rating} out of 5 stars</Text>
                            </View>

                            {/* Location */}
                            <View style={styles.formGroup}>
                                <Text style={styles.label}>Your Location (Optional)</Text>
                                <TextInput
                                    style={styles.input}
                                    placeholder="e.g., Mumbai, India"
                                    value={reviewData.location}
                                    onChangeText={(text) => setReviewData({...reviewData, location: text})}
                                />
                            </View>

                            {/* Review */}
                            <View style={styles.formGroup}>
                                <Text style={styles.label}>Your Review *</Text>
                                <TextInput
                                    style={[styles.input, styles.textArea]}
                                    placeholder="Tell us about your experience with this product..."
                                    value={reviewData.review}
                                    onChangeText={(text) => setReviewData({...reviewData, review: text})}
                                    multiline
                                    numberOfLines={4}
                                    textAlignVertical="top"
                                />
                            </View>

                            {/* Buttons */}
                            <View style={styles.modalButtons}>
                                <TouchableOpacity
                                    style={[styles.modalButton, styles.cancelButton]}
                                    onPress={() => setShowReviewModal(false)}
                                >
                                    <Text style={styles.cancelButtonText}>Cancel</Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    style={[styles.modalButton, styles.submitButton]}
                                    onPress={handleReviewSubmit}
                                    disabled={submitting}
                                >
                                    {submitting ? (
                                        <ActivityIndicator size="small" color="#fff" />
                                    ) : (
                                        <Text style={styles.submitButtonText}>Submit Review</Text>
                                    )}
                                </TouchableOpacity>
                            </View>
                        </ScrollView>
                    </View>
                </View>
            </Modal>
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
        marginTop: 0,
        paddingHorizontal: 16,
        backgroundColor: "#ffffff",
    },
    header: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 16,
        textAlign: "center",
        color: "#333",
    },
    orderCard: {
        backgroundColor: "#fff",
        padding: 16,
        marginBottom: 12,
        borderRadius: 10,
        elevation: 0,
        borderWidth: 1,
        borderColor: '#e9ecef',
    },
    orderText: {
        fontSize: 16,
        marginLeft: 8,
        color: "#444",
    },
    bold: {
        fontWeight: "bold",
        color: "#111",
    },
    statusBadge: {
        fontWeight: "bold",
        paddingHorizontal: 10,
        paddingVertical: 2,
        borderRadius: 5,
        overflow: "hidden",
        marginLeft: 6,
    },
    delivered: {
        backgroundColor: "#28a745",
        color: "#fff",
    },
    pending: {
        backgroundColor: "#ffc107",
        color: "#000",
    },
    row: {
        flexDirection: "row",
        alignItems: "center",
        marginVertical: 4,
    },
    centered: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 20,
        backgroundColor: "#ffffff",
    },
    loadingText: {
        marginTop: 10,
        fontSize: 16,
        color: "#666",
    },
    errorText: {
        color: "red",
        textAlign: "center",
        marginBottom: 12,
        fontSize: 16,
    },
    loginButton: {
        marginTop: 10,
        color: "#007bff",
        fontWeight: "bold",
        textDecorationLine: "underline",
    },
    shopButton: {
        marginTop: 20,
        backgroundColor: "#007bff",
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 8,
        elevation: 2,
    },
    shopButtonText: {
        color: "#fff",
        fontWeight: "bold",
        fontSize: 16,
    },
    noOrdersText: {
        fontSize: 18,
        color: "#555",
    },
    detailsLink: {
        marginTop: 8,
        color: "#007bff",
        textDecorationLine: "underline",
    },
    listContainer: {
        paddingBottom: 100,
    },
    itemsContainer: {
        marginVertical: 8,
        paddingLeft: 8,
    },
    itemsLabel: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 4,
    },
    cartItemRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginVertical: 4,
    },
    cartItemText: {
        fontSize: 14,
        color: '#555',
        flex: 1,
    },
    cartItemActions: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    actionButton: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 8,
        paddingVertical: 5,
        borderRadius: 5,
        marginLeft: 6,
    },
    downloadButton: {
        backgroundColor: '#28a745',
    },
    reviewButton: {
        backgroundColor: '#007bff',
    },
    actionButtonText: {
        color: '#fff',
        fontSize: 11,
        fontWeight: 'bold',
        marginLeft: 3,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalContent: {
        backgroundColor: '#fff',
        borderRadius: 15,
        padding: 20,
        width: '90%',
        maxHeight: '80%',
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
    },
    productInfo: {
        marginBottom: 20,
        padding: 15,
        backgroundColor: '#f8f9fa',
        borderRadius: 8,
    },
    productName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 5,
    },
    productSubtext: {
        fontSize: 14,
        color: '#666',
    },
    formGroup: {
        marginBottom: 20,
    },
    label: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 8,
    },
    starsContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginVertical: 10,
    },
    ratingText: {
        textAlign: 'center',
        fontSize: 14,
        color: '#666',
        marginTop: 5,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        padding: 12,
        fontSize: 14,
        color: '#333',
    },
    textArea: {
        height: 100,
        textAlignVertical: 'top',
    },
    modalButtons: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 10,
    },
    modalButton: {
        flex: 1,
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
        marginHorizontal: 5,
    },
    cancelButton: {
        backgroundColor: '#6c757d',
    },
    cancelButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    submitButton: {
        backgroundColor: '#007bff',
    },
    submitButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
});

export default OrderHistoryScreen;
