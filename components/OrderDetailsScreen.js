import React, { useState, useEffect } from 'react';
import { 
  View, Text, FlatList, StyleSheet, ActivityIndicator, Alert 
} from 'react-native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Icon from 'react-native-vector-icons/MaterialIcons';

const OrderDetailsScreen = ({ route, navigation }) => {
  const { orderId } = route.params;
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchOrderDetails = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const token = await AsyncStorage.getItem('token');
      if (!token) {
        throw new Error('Please login to view order details');
      }

      const response = await axios.get(`https://madhu-backend.onrender.com/api/orders/${orderId}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        timeout: 10000
      });

      if (response.data.success) {
        setOrder(response.data.data);
      } else {
        throw new Error(response.data.message || 'Failed to fetch order details');
      }
    } catch (error) {
      console.error('Order details fetch error:', error);
      let errorMessage = 'Failed to load order details';

      if (error.response) {
        if (error.response.status === 401) {
          errorMessage = 'Session expired. Please login again.';
          await AsyncStorage.removeItem('token');
          navigation.navigate('Login');
        } else {
          errorMessage = error.response.data?.message || errorMessage;
        }
      } else {
        errorMessage = error.message || errorMessage;
      }

      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrderDetails();
  }, []);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#0066cc" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  if (!order) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>Order not found</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Order Details</Text>

      <View style={styles.card}>
        <Text style={styles.orderId}>Order ID: {order._id}</Text>
        <Text style={styles.date}>
          Ordered on: {new Date(order.createdAt).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          })}
        </Text>
        <Text style={[styles.status, 
          order.status === 'Delivered' && styles.delivered, 
          order.status === 'Cancelled' && styles.cancelled
        ]}>
          Status: {order.status}
        </Text>
      </View>

      <Text style={styles.sectionTitle}>Items</Text>
      <FlatList
        data={order.cartItems}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <View style={styles.productRow}>
            <Text style={styles.productName}>{item.name}</Text>
            <Text style={styles.productQty}>
              {item.quantity} × ₹{item.price.toFixed(2)}
            </Text>
          </View>
        )}
      />

      <Text style={styles.sectionTitle}>Order Summary</Text>
      <View style={styles.summary}>
        <Text style={styles.summaryText}>Total Amount: </Text>
        <Text style={styles.totalPrice}>₹{order.total.toFixed(2)}</Text>
      </View>

      {order.customer && (
        <>
          <Text style={styles.sectionTitle}>Customer Details</Text>
          <View style={styles.infoBox}>
            <Text style={styles.infoText}>Name: {order.customer.name}</Text>
            <Text style={styles.infoText}>Phone: {order.customer.phone}</Text>
          </View>
        </>
      )}

      {order.shippingAddress && (
        <>
          <Text style={styles.sectionTitle}>Delivery Address</Text>
          <View style={styles.infoBox}>
            <Text style={styles.infoText}>{order.shippingAddress}</Text>
          </View>
        </>
      )}

      <Text style={styles.sectionTitle}>Payment Method</Text>
      <View style={styles.infoBox}>
        <Text style={styles.infoText}>{order.paymentMethod}</Text>
      </View>

      {order.notes && (
        <>
          <Text style={styles.sectionTitle}>Additional Notes</Text>
          <View style={styles.infoBox}>
            <Text style={styles.infoText}>{order.notes}</Text>
          </View>
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 16
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333'
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    elevation: 2
  },
  orderId: {
    fontWeight: '600',
    color: '#333'
  },
  date: {
    color: '#666',
    fontSize: 14,
    marginBottom: 12
  },
  status: {
    fontWeight: '600',
    padding: 6,
    borderRadius: 4
  },
  delivered: {
    backgroundColor: '#d4edda',
    color: '#155724'
  },
  cancelled: {
    backgroundColor: '#f8d7da',
    color: '#721c24'
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
    color: '#333'
  },
  productRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 6,
    marginBottom: 6
  },
  productName: {
    color: '#333'
  },
  productQty: {
    color: '#666'
  },
  summary: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 12,
    backgroundColor: '#fff',
    borderRadius: 6,
    marginBottom: 6
  },
  totalPrice: {
    fontWeight: 'bold',
    color: '#0066cc'
  },
  infoBox: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 6,
    marginBottom: 6
  },
  infoText: {
    color: '#333'
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  errorText: {
    color: '#dc3545',
    fontSize: 16,
    textAlign: 'center'
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  emptyText: {
    fontSize: 18,
    color: '#666'
  }
});

export default OrderDetailsScreen;
