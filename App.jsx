
import React, { useEffect, useRef } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { Provider as PaperProvider } from 'react-native-paper';
import { Linking } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import StackNavigator from './navigation/StackNavigator';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { CheckoutProvider } from './context/CheckoutContext';

// Deep linking configuration - only handle non-payment deep links here
// Payment result is handled directly by PaymentWebViewScreen
const linking = {
  prefixes: ['madhusewing://', 'madhuapp://', 'https://madhusewingmachines.com'],
  config: {
    screens: {
      HomeScreen: 'home',
      CheckoutScreen: 'checkout',
    },
  },
};

const App = () => {
  const navigationRef = useRef(null);

  // Check for pending payment when app opens
  useEffect(() => {
    const checkPendingPayment = async () => {
      try {
        const pendingTransactionId = await AsyncStorage.getItem('pendingTransactionId');
        const pendingOrder = await AsyncStorage.getItem('pendingOrder');
        
        if (pendingTransactionId && pendingOrder) {
          console.log('Found pending payment, checking status...');
          
          const token = await AsyncStorage.getItem('token');
          const userId = await AsyncStorage.getItem('userId');
          
          if (!token || !userId) {
            console.log('No auth data, skipping payment check');
            return;
          }

          // Check payment status from backend
          const response = await fetch(
            `https://madhusewingmachines.com/api/phonepe/checkPayment/${pendingTransactionId}/${userId}`,
            {
              headers: {
                'Authorization': `Bearer ${token}`,
              },
            }
          );

          const result = await response.json();
          console.log('Pending payment status:', result);

          if (result.success) {
            const paymentState = result.success.status || result.success.state;
            
            if (paymentState === 'COMPLETED' || paymentState === 'SUCCESS') {
              // Payment was successful - navigate to PaymentSuccess screen
              console.log('Payment completed! Navigating to success screen...');
              
              // Small delay to ensure navigation is ready
              setTimeout(() => {
                if (navigationRef.current) {
                  navigationRef.current.navigate('PaymentResultScreen', {
                    transactionId: pendingTransactionId,
                    status: paymentState,
                    userId: userId
                  });
                }
              }, 500);
            } else if (paymentState === 'FAILED' || paymentState === 'FAILURE') {
              // Payment failed - clear pending data
              console.log('Payment failed, clearing pending data');
              await AsyncStorage.removeItem('pendingTransactionId');
              await AsyncStorage.removeItem('pendingOrder');
            }
            // If PENDING, leave it for next check
          }
        }
      } catch (error) {
        console.error('Error checking pending payment:', error);
      }
    };

    // Check after a short delay to ensure app is fully loaded
    const timer = setTimeout(checkPendingPayment, 1000);
    return () => clearTimeout(timer);
  }, []);

  // Log deep link events for debugging
  useEffect(() => {
    const handleDeepLink = (event) => {
      console.log('Deep link received:', event.url);
    };

    // Listen for deep links while app is open
    const subscription = Linking.addEventListener('url', handleDeepLink);

    // Check if app was opened via deep link
    Linking.getInitialURL().then((url) => {
      if (url) {
        console.log('App opened with deep link:', url);
      }
    });

    return () => {
      subscription.remove();
    };
  }, []);

  return (     
    <CheckoutProvider>
    <WishlistProvider>
    <CartProvider>
    <PaperProvider>
      <NavigationContainer 
        ref={navigationRef}
        linking={linking}
        onStateChange={(state) => {
          console.log('Navigation state changed:', state?.routes?.[state?.index]?.name);
        }}
      >
        <StackNavigator />
      </NavigationContainer>
      </PaperProvider>  
      </CartProvider> 
      </WishlistProvider>  
      </CheckoutProvider>
  );
};

export default App;
