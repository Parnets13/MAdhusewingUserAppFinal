import React, { useEffect, useState } from "react";
import { View, Text, FlatList, ActivityIndicator, StyleSheet, TouchableOpacity } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { useNavigation } from "@react-navigation/native";
import Icon from "react-native-vector-icons/MaterialIcons";

const OrderHistoryScreen = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigation = useNavigation();

    const fetchOrders = async () => {
        try {
            setLoading(true);
            setError(null);

            const token = await AsyncStorage.getItem("token");
            if (!token) throw new Error("Please log in to view your orders.");

            const response = await axios.get("https://madhu-backend.onrender.com/api/orders/my-orders", {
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

    const renderItem = ({ item }) => (
        <View style={styles.orderCard}>
            <View style={styles.row}>
                <Icon name="receipt-long" size={20} color="#555" />
                <Text style={styles.orderText}> Order ID: <Text style={styles.bold}>{item._id.slice(-6).toUpperCase()}</Text></Text>
            </View>
            <View style={styles.row}>
                <Icon name="calendar-today" size={20} color="#555" />
                <Text style={styles.orderText}> Date: <Text style={styles.bold}>{new Date(item.createdAt).toLocaleString()}</Text></Text>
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
                <Text style={styles.orderText}> Total: ₹<Text style={styles.bold}>{item.total.toFixed(2)}</Text></Text>
            </View>

            {/* Enable if OrderDetails screen exists
            <TouchableOpacity onPress={() => navigation.navigate("OrderDetails", { orderId: item._id })}>
                <Text style={styles.detailsLink}>View Details</Text>
            </TouchableOpacity> */}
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
        <View style={styles.container}>
            <Text style={styles.header}>🛒 Your Orders</Text>
            <FlatList
                data={orders}
                keyExtractor={(item) => item._id}
                renderItem={renderItem}
                contentContainerStyle={styles.listContainer}
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        marginTop: 20,
        paddingHorizontal: 16,
        backgroundColor: "#f0f4f7",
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
        elevation: 3,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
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
        backgroundColor: "#f9f9f9",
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
        paddingBottom: 20,
    },
});

export default OrderHistoryScreen;
