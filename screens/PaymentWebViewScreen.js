import React, { useRef, useState } from 'react';
import {
  View,
  ActivityIndicator,
  StyleSheet,
  Alert,
  TouchableOpacity,
  Text,
  Linking,
} from 'react-native';
import { WebView } from 'react-native-webview';
import { useNavigation, useRoute } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
const parseQueryParams = (url) => {
  const queryStart = url.indexOf('?');
  if (queryStart === -1) return {};
  const query = url.slice(queryStart + 1);
  return query.split('&').reduce((acc, pair) => {
    const [key, value] = pair.split('=');
    if (key) acc[decodeURIComponent(key)] = decodeURIComponent(value || '');
    return acc;
  }, {});
};

const DEEP_LINK_SCHEME = 'madhuapp://';
const SUCCESS_STATUSES = ['COMPLETED', 'SUCCESS', 'PAYMENT_SUCCESS'];
const FAILURE_STATUSES = ['FAILED', 'FAILURE', 'PAYMENT_ERROR', 'ERROR'];

const PaymentWebViewScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { paymentUrl, transactionId, orderData } = route.params;
  const [loading, setLoading] = useState(true);
  const webViewRef = useRef(null);
  const resultHandled = useRef(false); // prevent double-firing

  const handlePaymentResult = async (status) => {
    // Only handle once — intermediate redirects can fire this multiple times
    if (resultHandled.current) return;
    resultHandled.current = true;

    // Navigate to result screen — it will poll backend for real status
    navigation.replace('PaymentResultScreen', { transactionId, orderData });
  };

  const handleNavigationChange = (navState) => {
    const { url } = navState;
    if (!url || resultHandled.current) return;

    // Only trust the deep link for the final result — ignore intermediate redirects
    if (url.startsWith(DEEP_LINK_SCHEME)) {
      const params = parseQueryParams(url);
      const status = params.status || 'PENDING';
      handlePaymentResult(status);
    }
  };

  // Intercept UPI intent URLs and open them natively so UPI apps appear
  const handleShouldStartLoadWithRequest = (request) => {
    const { url } = request;

    // UPI intent — open in native UPI app (GPay, PhonePe, Paytm, etc.)
    if (url.startsWith('upi://') || url.startsWith('intent://')) {
      Linking.canOpenURL(url)
        .then((supported) => {
          if (supported) {
            Linking.openURL(url);
          } else {
            Alert.alert(
              'No UPI App Found',
              'Please install a UPI app like Google Pay, PhonePe, or Paytm to pay.',
            );
          }
        })
        .catch(() => {
          Alert.alert('Error', 'Could not open UPI app.');
        });
      return false;
    }

    // Deep link back to app — also handle here in case onNavigationStateChange misses it
    if (url.startsWith(DEEP_LINK_SCHEME)) {
      const params = parseQueryParams(url);
      const status = params.status || 'PENDING';
      handlePaymentResult(status);
      return false;
    }

    return true;
  };

  const handleError = () => {
    Alert.alert(
      'Payment Error',
      'Something went wrong loading the payment page.',
      [{ text: 'Go Back', onPress: () => navigation.goBack() }]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => {
          Alert.alert(
            'Cancel Payment',
            'Are you sure you want to cancel the payment?',
            [
              { text: 'No', style: 'cancel' },
              { text: 'Yes', onPress: () => navigation.goBack() },
            ]
          );
        }}>
          <Text style={styles.cancelText}>✕ Cancel</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Secure Payment</Text>
        <View style={{ width: 70 }} />
      </View>

      {loading && (
        <View style={styles.loaderOverlay}>
          <ActivityIndicator size="large" color="#4CAF50" />
          <Text style={styles.loaderText}>Loading payment page...</Text>
        </View>
      )}

      <WebView
        ref={webViewRef}
        source={{ uri: paymentUrl }}
        onLoadEnd={() => setLoading(false)}
        onNavigationStateChange={handleNavigationChange}
        onShouldStartLoadWithRequest={handleShouldStartLoadWithRequest}
        onError={handleError}
        javaScriptEnabled
        domStorageEnabled
        startInLoadingState
        // Spoof as Chrome mobile browser so PhonePe shows UPI app list
        userAgent="Mozilla/5.0 (Linux; Android 10; Mobile) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36"
        style={styles.webview}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    paddingTop: 44,
  },
  headerTitle: { fontSize: 16, fontWeight: '600', color: '#333' },
  cancelText: { fontSize: 14, color: '#dc3545', fontWeight: '600' },
  webview: { flex: 1 },
  loaderOverlay: {
    position: 'absolute',
    top: 80,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    zIndex: 10,
  },
  loaderText: { marginTop: 12, color: '#666', fontSize: 14 },
});

export default PaymentWebViewScreen;
