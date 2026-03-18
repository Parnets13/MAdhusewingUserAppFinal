import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation, useRoute } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCart } from '../context/CartContext';

const MAX_POLLS = 10;
const POLL_INTERVAL = 3000; // 3 seconds

const PaymentResultScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { clearCart } = useCart();
  const { transactionId, orderData } = route.params || {};

  const [status, setStatus] = useState('loading'); // 'loading' | 'success' | 'failed'
  const pollCount = useRef(0);
  const pollTimer = useRef(null);

  useEffect(() => {
    if (!transactionId) {
      setStatus('failed');
      return;
    }
    pollPaymentStatus();
    return () => clearTimeout(pollTimer.current);
  }, []);

  const pollPaymentStatus = async () => {
    try {
      const token = await AsyncStorage.getItem('token');
      const userId = await AsyncStorage.getItem('userId');

      const response = await fetch(
        `https://madhusewingmachines.com/api/phonepe/checkPayment/${transactionId}/${userId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      const result = await response.json();
      console.log('Payment status poll:', result);

      // Backend returns { success: { status/state: '...' } }
      const paymentState = (
        result?.success?.status ||
        result?.success?.state ||
        result?.state ||
        result?.status ||
        ''
      ).toUpperCase();

      if (paymentState === 'COMPLETED' || paymentState === 'SUCCESS' || paymentState === 'PAYMENT_SUCCESS') {
        await placeOrder(token);
        clearCart();
        setStatus('success');
        return;
      }

      if (paymentState === 'FAILED' || paymentState === 'FAILURE' || paymentState === 'PAYMENT_ERROR') {
        setStatus('failed');
        return;
      }

      // Still pending — retry up to MAX_POLLS
      pollCount.current += 1;
      if (pollCount.current < MAX_POLLS) {
        pollTimer.current = setTimeout(pollPaymentStatus, POLL_INTERVAL);
      } else {
        // Timed out — mark failed
        setStatus('failed');
      }
    } catch (err) {
      console.error('Payment status check error:', err);
      pollCount.current += 1;
      if (pollCount.current < MAX_POLLS) {
        pollTimer.current = setTimeout(pollPaymentStatus, POLL_INTERVAL);
      } else {
        setStatus('failed');
      }
    }
  };

  const placeOrder = async (token) => {
    if (!orderData) return;
    try {
      const response = await fetch('https://madhusewingmachines.com/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...orderData,
          paymentStatus: 'Paid',
          transactionId,
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Order creation failed');
    } catch (err) {
      console.error('Order creation failed:', err);
    }
  };

  if (status === 'loading') {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#4CAF50" />
        <Text style={styles.loadingTitle}>Verifying Payment...</Text>
        <Text style={styles.loadingSubtitle}>Please wait, do not close the app</Text>
      </View>
    );
  }

  const isSuccess = status === 'success';

  return (
    <View style={styles.container}>
      <Icon
        name={isSuccess ? 'check-circle' : 'cancel'}
        size={100}
        color={isSuccess ? '#4CAF50' : '#dc3545'}
      />
      <Text style={[styles.title, { color: isSuccess ? '#2E7D32' : '#dc3545' }]}>
        {isSuccess ? 'Payment Successful!' : 'Payment Failed'}
      </Text>
      <Text style={styles.message}>
        {isSuccess
          ? 'Your order has been placed successfully.'
          : 'Your payment could not be processed. Please try again.'}
      </Text>
      {transactionId && (
        <Text style={styles.txnId}>Transaction ID: {transactionId}</Text>
      )}

      <TouchableOpacity
        style={[styles.button, { backgroundColor: isSuccess ? '#4CAF50' : '#dc3545' }]}
        onPress={() => navigation.navigate('HomeScreen')}
      >
        <Text style={styles.buttonText}>
          {isSuccess ? 'Continue Shopping' : 'Go Home'}
        </Text>
      </TouchableOpacity>

      {!isSuccess && (
        <TouchableOpacity
          style={styles.retryButton}
          onPress={() => navigation.navigate('CheckoutScreen')}
        >
          <Text style={styles.retryText}>Try Again</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
    backgroundColor: '#f8f9fa',
  },
  loadingTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    marginTop: 20,
  },
  loadingSubtitle: {
    fontSize: 14,
    color: '#888',
    marginTop: 8,
    textAlign: 'center',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 12,
    textAlign: 'center',
  },
  message: {
    fontSize: 16,
    color: '#555',
    textAlign: 'center',
    marginBottom: 12,
  },
  txnId: {
    fontSize: 12,
    color: '#999',
    marginBottom: 32,
  },
  button: {
    borderRadius: 25,
    paddingVertical: 14,
    paddingHorizontal: 32,
    marginBottom: 12,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  retryButton: {
    paddingVertical: 12,
    paddingHorizontal: 24,
  },
  retryText: {
    color: '#007bff',
    fontSize: 15,
    fontWeight: '600',
  },
});

export default PaymentResultScreen;
