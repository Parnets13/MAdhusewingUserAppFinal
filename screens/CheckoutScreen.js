import React, { useRef, useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Image,
  Animated,
  TextInput,
  ActivityIndicator,
  Alert,
  Dimensions
} from 'react-native';
import Easing from 'react-native/Libraries/Animated/Easing';
import { useCart } from '../context/CartContext';
import Icon from 'react-native-vector-icons/MaterialIcons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import axios from 'axios';
import ConfettiCannon from 'react-native-confetti-cannon';
const { width, height } = Dimensions.get('window');
const CheckoutPage = () => {
  const navigation = useNavigation();
  const { cart, clearCart } = useCart();
  const [addressOption, setAddressOption] = useState(null);
  const [address, setAddress] = useState({
    fullName: '',
    phone: '',
    street: '',
    city: '',
    state: '',
    zip: '',
    country: 'India',
  });
  const [defaultAddress, setDefaultAddress] = useState({});
  const [profileLoading, setProfileLoading] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState('COD');
  const [validated, setValidated] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [token, setToken] = useState(null);
  const [userId, setUserId] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);

  // Enhanced animation values
  const checkmarkScale = useRef(new Animated.Value(0)).current;
  const successSlideUp = useRef(new Animated.Value(height)).current;
  const successOpacity = useRef(new Animated.Value(0)).current;
  const pulseAnimation = useRef(new Animated.Value(1)).current;
  const rotateAnimation = useRef(new Animated.Value(0)).current;
  const backgroundScale = useRef(new Animated.Value(0)).current;
  const sparkleAnimation = useRef(new Animated.Value(0)).current;
  const floatingAnimation = useRef(new Animated.Value(0)).current;
  const textSlideAnimation = useRef(new Animated.Value(50)).current;
  const buttonSlideAnimation = useRef(new Animated.Value(100)).current;

  // Load user data on mount
  useEffect(() => {
    const loadAuthData = async () => {
      try {
        const storedToken = await AsyncStorage.getItem('token');
        const storedUserId = await AsyncStorage.getItem('userId');

        if (!storedToken || !storedUserId) {
          Alert.alert('Login Required', 'Please login to proceed with checkout');
          navigation.navigate('Login');
          return;
        }

        setToken(storedToken);
        setUserId(storedUserId);
        fetchUserProfile(storedToken, storedUserId);
      } catch (error) {
        console.error('Failed to load auth data:', error);
        setError('Failed to load user data. Please try again.');
      }
    };

    loadAuthData();
  }, [navigation]);

  const fetchUserProfile = async () => {
    setProfileLoading(true);
    try {
      const token = await AsyncStorage.getItem('token');
      const userId = await AsyncStorage.getItem('userId');

      if (!token || !userId) {
        throw new Error('Authentication required');
      }

      const response = await axios.post(`https://madhusewingmachines.com/api/auth/profile`, {
        userId: userId
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      const userData = response.data;
      console.log('Profile API response:', JSON.stringify(userData));
      setDefaultAddress({
        name: userData.name || '',
        phone: userData.phone || '',
        street: userData.address?.street || '',
        city: userData.address?.city || '',
        state: userData.address?.state || '',
        zip: userData.address?.zip || '',
        country: userData.address?.country || 'India'
      });
      setProfileLoading(false);

    } catch (error) {
      console.error('Profile fetch error:', error);
      setProfileLoading(false);
      Alert.alert(
        'Authentication Error',
        'Please login again',
        [
          { text: 'OK', onPress: () => navigation.replace('LoginPage') }
        ]
      );
    }
  };

  useEffect(() => {
    fetchUserProfile();
  }, []);

  const handleInputChange = (name, value) => {
    setAddress(prev => ({ ...prev, [name]: value }));
  };

  // Enhanced success animation with multiple effects
  const animateSuccess = () => {
    // Start all animations simultaneously
    Animated.parallel([
      // Background scale animation
      Animated.timing(backgroundScale, {
        toValue: 1,
        duration: 800,
        easing: Easing.out(Easing.quad),
        useNativeDriver: true,
      }),
      // Slide up animation
      Animated.timing(successSlideUp, {
        toValue: 0,
        duration: 600,
        easing: Easing.out(Easing.quad),
        useNativeDriver: true,
      }),
      // Opacity animation
      Animated.timing(successOpacity, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
    ]).start(() => {
      // After initial animations, start the checkmark animation
      Animated.sequence([
        Animated.timing(checkmarkScale, {
          toValue: 1.3,
          duration: 300,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(checkmarkScale, {
          toValue: 1,
          duration: 400,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        })
      ]).start();

      // Start text slide animation
      Animated.timing(textSlideAnimation, {
        toValue: 0,
        duration: 600,
        delay: 300,
        easing: Easing.out(Easing.quad),
        useNativeDriver: true,
      }).start();

      // Start button slide animation
      Animated.timing(buttonSlideAnimation, {
        toValue: 0,
        duration: 600,
        delay: 500,
        easing: Easing.out(Easing.quad),
        useNativeDriver: true,
      }).start();

      // Start continuous animations
      startPulseAnimation();
      startRotationAnimation();
      startSparkleAnimation();
      startFloatingAnimation();
    });
  };

  const startPulseAnimation = () => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnimation, {
          toValue: 1.05,
          duration: 1500,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnimation, {
          toValue: 1,
          duration: 1500,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
      ])
    ).start();
  };

  const startRotationAnimation = () => {
    Animated.loop(
      Animated.timing(rotateAnimation, {
        toValue: 1,
        duration: 4000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();
  };

  const startSparkleAnimation = () => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(sparkleAnimation, {
          toValue: 1,
          duration: 2000,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(sparkleAnimation, {
          toValue: 0,
          duration: 2000,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
      ])
    ).start();
  };

  const startFloatingAnimation = () => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(floatingAnimation, {
          toValue: 1,
          duration: 3000,
          easing: Easing.inOut(Easing.sine),
          useNativeDriver: true,
        }),
        Animated.timing(floatingAnimation, {
          toValue: 0,
          duration: 3000,
          easing: Easing.inOut(Easing.sine),
          useNativeDriver: true,
        }),
      ])
    ).start();
  };

  const handleContinueShopping = () => {
    // Reset all animations
    checkmarkScale.setValue(0);
    successSlideUp.setValue(height);
    successOpacity.setValue(0);
    pulseAnimation.setValue(1);
    rotateAnimation.setValue(0);
    backgroundScale.setValue(0);
    sparkleAnimation.setValue(0);
    floatingAnimation.setValue(0);
    textSlideAnimation.setValue(50);
    buttonSlideAnimation.setValue(100);

    setShowSuccess(false);
    navigation.goBack();
  };

  const validatePhone = (phone) => /^[0-9]{10}$/.test(phone);
  const validatezip = (zip) => /^[0-9]{6}$/.test(zip);
  const isValidObjectId = (id) => /^[0-9a-fA-F]{24}$/.test(id);

  const handleAddressOptionSelect = (option) => {
    setAddressOption(option);
    if (option === 'registered' && defaultAddress) {
      setAddress({
        fullName: defaultAddress.name || '',
        phone: defaultAddress.phone || '',
        street: defaultAddress.street || '',
        city: defaultAddress.city || '',
        state: defaultAddress.state || '',
        zip: defaultAddress.zip || '',
        country: defaultAddress.country || 'India',
      });
    } else if (option === 'new') {
      setAddress({
        fullName: '',
        phone: '',
        street: '',
        city: '',
        state: '',
        zip: '',
        country: 'India',
      });
    }
  };

  const placeOrder = async (useRegisteredAddress = false) => {
    setIsLoading(true);
    setError(null);

    try {
      // Validate required fields if not using registered address
      if (!useRegisteredAddress) {
        const requiredFields = ['fullName', 'phone', 'street', 'city', 'state', 'zip'];
        const missingFields = requiredFields.filter(field => !address[field]);

        if (missingFields.length > 0) {
          setValidated(true);
          throw new Error(`Please fill in all required fields: ${missingFields.join(', ')}`);
        }

        if (!validatePhone(address.phone)) {
          throw new Error('Please enter a valid 10-digit phone number');
        }

        if (!validatezip(address.zip)) {
          throw new Error('Please enter a valid 6-digit zip');
        }
      }

      if (!userId || !isValidObjectId(userId)) {
        throw new Error('Invalid user information. Please login again.');
      }

      const finalAddress = useRegisteredAddress ? {
        fullName: defaultAddress.name || '',
        phone: defaultAddress.phone || '',
        street: defaultAddress.street || '',
        city: defaultAddress.city || '',
        state: defaultAddress.state || '',
        zip: defaultAddress.zip || '',
        country: defaultAddress.country || 'India',
      } : address;

      const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

      const orderData = {
        userId: userId,
        fullName: finalAddress.fullName,
        phone: finalAddress.phone,
        street: finalAddress.street,
        city: finalAddress.city,
        state: finalAddress.state,
        zip: finalAddress.zip,
        country: finalAddress.country || 'India',
        cartItems: cart.map(item => ({
          productId: item._id,
          name: item.name,
          quantity: item.quantity,
          price: item.price,
          images: item.images || [],
          type: item.type || 'product',
          selectedMachines: item.selectedMachines || [],
        })),
        subtotal: total,
        shipping: 0,
        total: total,
        paymentMethod: paymentMethod,
        status: 'Pending',
        paymentStatus: 'Pending',
      };

      // Online payment — initiate PhonePe and open WebView
      if (paymentMethod === 'Online') {
        const paymentData = {
          userId,
          username: finalAddress.fullName,
          Mobile: finalAddress.phone,
          orderId: `ORD_${Date.now()}`,
          amount: total,
          platform: 'mobile',
        };

        const paymentResponse = await fetch(
          'https://madhusewingmachines.com/api/phonepe/addpayment',
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(paymentData),
          }
        );

        const paymentResult = await paymentResponse.json();

        if (!paymentResponse.ok || !paymentResult.success) {
          throw new Error(
            paymentResult.error || paymentResult.details || 'Payment initialization failed'
          );
        }

        if (!paymentResult.url) {
          throw new Error('No payment URL received from server');
        }

        // Navigate to WebView with payment URL; order will be created after success
        navigation.navigate('PaymentWebViewScreen', {
          paymentUrl: paymentResult.url,
          transactionId: paymentResult.transactionId || paymentResult.orderId,
          orderData,
        });
        return;
      }

      // COD — create order directly
      const response = await fetch('https://madhusewingmachines.com/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(orderData),
      });

      const responseData = await response.json();

      if (!response.ok) {
        throw new Error(responseData.message || `Request failed with status ${response.status}`);
      }

      if (!responseData.success) {
        throw new Error(responseData.message || 'Order failed');
      }

      clearCart();
      setShowSuccess(true);
      animateSuccess();

    } catch (error) {
      console.error('Order error:', error);
      setError(error.message);
      Alert.alert('Order Failed', error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleProceedToPayment = async () => {
    await placeOrder(false);
  };

  const handleUseRegisteredAddress = async () => {
    await placeOrder(true);
  };

  if (!token || !userId) {
    return (
      <View style={styles.authContainer}>
        <Text style={styles.authText}>Please login to continue</Text>
        <TouchableOpacity
          style={styles.authButton}
          onPress={() => navigation.navigate('Login')}
        >
          <Text style={styles.authButtonText}>Go to Login</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (!cart || cart.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>Your cart is empty</Text>
        <TouchableOpacity
          style={styles.continueButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.continueButtonText}>Continue Shopping</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (showSuccess) {
    const spin = rotateAnimation.interpolate({
      inputRange: [0, 1],
      outputRange: ['0deg', '360deg'],
    });

    const sparkleOpacity = sparkleAnimation.interpolate({
      inputRange: [0, 0.5, 1],
      outputRange: [0.3, 1, 0.3],
    });

    const floatingY = floatingAnimation.interpolate({
      inputRange: [0, 1],
      outputRange: [0, -10],
    });

    return (
      <View style={styles.successContainer}>
        {/* Animated Background */}
        <Animated.View
          style={[
            styles.successBackground,
            {
              transform: [{ scale: backgroundScale }],
              opacity: successOpacity,
            }
          ]}
        />

        {/* Sparkle Effects */}
        <Animated.View
          style={[
            styles.sparkleContainer,
            {
              opacity: sparkleOpacity,
            }
          ]}
        >
          <View style={[styles.sparkle, { top: 100, left: 50 }]} />
          <View style={[styles.sparkle, { top: 200, right: 80 }]} />
          <View style={[styles.sparkle, { bottom: 300, left: 100 }]} />
          <View style={[styles.sparkle, { bottom: 200, right: 50 }]} />
          <View style={[styles.sparkle, { top: 150, right: 150 }]} />
        </Animated.View>

        {/* Rotating Background Elements */}
        <Animated.View
          style={[
            styles.rotatingBackground,
            {
              transform: [{ rotate: spin }],
              opacity: successOpacity,
            }
          ]}
        >
          <View style={styles.rotatingCircle1} />
          <View style={styles.rotatingCircle2} />
          <View style={styles.rotatingCircle3} />
        </Animated.View>

        {/* Main Success Content */}
        <Animated.View
          style={[
            styles.successBox,
            {
              transform: [
                { translateY: successSlideUp },
                { scale: pulseAnimation },
                { translateY: floatingY }
              ],
              opacity: successOpacity,
            }
          ]}
        >
          <Animated.View
            style={[
              styles.checkmarkContainer,
              {
                transform: [{ scale: checkmarkScale }]
              }
            ]}
          >
            <Icon name="check-circle" size={100} color="#4CAF50" />
          </Animated.View>

          <Animated.View
            style={{
              transform: [{ translateY: textSlideAnimation }]
            }}
          >
            <Text style={styles.successTitle}>Order Confirmed!</Text>
            <Text style={styles.successMessage}>
              Your order has been placed successfully
            </Text>
            <Text style={styles.successSubMessage}>
              You will receive a confirmation email shortly
            </Text>
          </Animated.View>

          {/* Order details */}
          <Animated.View
            style={[
              styles.orderSummary,
              {
                transform: [{ translateY: textSlideAnimation }]
              }
            ]}
          >
            <Text style={styles.orderTotal}>
              Total: ₹{cart.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2)}
            </Text>
            <Text style={styles.orderItems}>
              {cart.length} item{cart.length > 1 ? 's' : ''} ordered
            </Text>
          </Animated.View>

          {/* Continue Shopping Button */}
          <Animated.View
            style={{
              transform: [{ translateY: buttonSlideAnimation }]
            }}
          >
            <TouchableOpacity
              style={styles.continueShoppingButton}
              onPress={handleContinueShopping}
            >
              <Icon name="shopping-cart" size={20} color="#fff" style={{ marginRight: 8 }} />
              <Text style={styles.continueShoppingText}>Continue Shopping</Text>
            </TouchableOpacity>
          </Animated.View>
        </Animated.View>

        {/* Enhanced Confetti Animation */}
        <ConfettiCannon
          count={200}
          origin={{ x: width / 2, y: 0 }}
          fadeOut={true}
          explosionSpeed={400}
          fallSpeed={2500}
          colors={['#4CAF50', '#81C784', '#A5D6A7', '#C8E6C9', '#E8F5E9', '#FFD700', '#FFA500']}
        />

        {/* Additional confetti from sides */}
        <ConfettiCannon
          count={100}
          origin={{ x: 0, y: height / 3 }}
          fadeOut={true}
          explosionSpeed={300}
          fallSpeed={3000}
          colors={['#4CAF50', '#81C784', '#FFD700']}
        />

        <ConfettiCannon
          count={100}
          origin={{ x: width, y: height / 3 }}
          fadeOut={true}
          explosionSpeed={300}
          fallSpeed={3000}
          colors={['#4CAF50', '#81C784', '#FFD700']}
        />
      </View>
    );
  }

  return (
    <View style={styles.mainContainer}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* Order Summary Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Order Summary</Text>
          {cart.map((item) => (
            <View key={`${item._id}-${item.quantity}`} style={styles.itemContainer}>
              <Image
                source={{
                  uri: item.images && item.images.length > 0
                    ? `https://madhusewingmachines.com/uploads/${typeof item.images[0] === 'object' ? item.images[0].url : item.images[0]}`
                    : 'https://via.placeholder.com/80',
                }}
                style={styles.productImage}
              />

              <View style={styles.itemDetails}>
                <Text style={styles.productName}>{item.name}</Text>
                <Text style={styles.productPrice}>₹{(item.price * item.quantity).toFixed(2)}</Text>
                <Text style={styles.productQuantity}>Qty: {item.quantity}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Payment Method Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Payment Method</Text>
          <View style={styles.paymentMethodContainer}>
            <TouchableOpacity
              style={[
                styles.paymentMethodButton,
                paymentMethod === 'COD' && styles.selectedPaymentMethod
              ]}
              onPress={() => setPaymentMethod('COD')}
            >
              <Text>Cash on Delivery</Text>
              {paymentMethod === 'COD' && <Icon name="check" size={20} color="#4CAF50" />}
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.paymentMethodButton,
                paymentMethod === 'Online' && styles.selectedPaymentMethod
              ]}
              onPress={() => setPaymentMethod('Online')}
            >
              <Text>Online Payment</Text>
              {paymentMethod === 'Online' && <Icon name="check" size={20} color="#4CAF50" />}
            </TouchableOpacity>
          </View>
        </View>

        {/* Address Selection */}
        {!addressOption && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Choose Delivery Address</Text>

            {profileLoading ? (
              <View style={[styles.addressOptionCard, { flexDirection: 'row', alignItems: 'center', gap: 10 }]}>
                <ActivityIndicator color="#64C3F9" />
                <Text style={{ color: '#999', fontSize: 13 }}>Loading registered address...</Text>
              </View>
            ) : defaultAddress && defaultAddress.name ? (
              <TouchableOpacity
                style={styles.addressOptionCard}
                onPress={() => handleAddressOptionSelect('registered')}
              >
                <View style={styles.addressOptionContent}>
                  <Icon name="home" size={24} color="#64C3F9" style={styles.addressIcon} />
                  <View style={styles.addressTextContainer}>
                    <Text style={styles.addressOptionTitle}>Use Registered Address</Text>
                    <Text style={styles.addressName}>{defaultAddress.name}</Text>
                    <Text style={styles.addressText}>
                      {defaultAddress.street ? `${defaultAddress.street}, ` : ''}
                      {defaultAddress.city}{defaultAddress.state ? `, ${defaultAddress.state}` : ''}{defaultAddress.zip ? ` - ${defaultAddress.zip}` : ''}
                    </Text>
                    <Text style={styles.addressPhone}>📞 {defaultAddress.phone}</Text>
                  </View>
                </View>
                <Text style={styles.useThisButton}>Use This</Text>
              </TouchableOpacity>
            ) : null}

            <TouchableOpacity
              style={styles.addressOptionCard}
              onPress={() => handleAddressOptionSelect('new')}
            >
              <View style={styles.addressOptionContent}>
                <Icon name="add" size={24} color="#64C3F9" style={styles.addressIcon} />
                <View style={styles.addressTextContainer}>
                  <Text style={styles.addressOptionTitle}>Add New Address</Text>
                  <Text style={styles.addressText}>Enter a different delivery address</Text>
                </View>
              </View>
              <Text style={styles.useThisButton}>Add New</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Registered Address Confirmation */}
        {addressOption === 'registered' && defaultAddress && (
          <View style={styles.section}>
            <View style={styles.addressHeader}>
              <Text style={styles.sectionTitle}>Delivery Address</Text>
              <TouchableOpacity onPress={() => setAddressOption(null)}>
                <Text style={styles.changeButton}>Change</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.addressCard}>
              <Text style={styles.addressName}>{defaultAddress.name}</Text>
              <Text style={styles.addressDetail}>{defaultAddress.street}</Text>
              <Text style={styles.addressDetail}>
                {defaultAddress.city}, {defaultAddress.state} - {defaultAddress.zip}
              </Text>
              <Text style={styles.addressDetail}>{defaultAddress.country}</Text>
              <Text style={styles.addressPhone}>📞 {defaultAddress.phone}</Text>
            </View>
            <TouchableOpacity
              style={styles.placeOrderButton}
              onPress={handleUseRegisteredAddress}
              disabled={isLoading}
            >
              {isLoading ? (
                <ActivityIndicator color="#FFF" />
              ) : (
                <Text style={styles.orderButtonText}>
                  Place Order - ₹{cart.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2)}
                </Text>
              )}
            </TouchableOpacity>
          </View>
        )}

        {/* New Address Form */}
        {addressOption === 'new' && (
          <View style={styles.section}>
            <View style={styles.addressHeader}>
              <Text style={styles.sectionTitle}>New Shipping Address</Text>
              <TouchableOpacity onPress={() => setAddressOption(null)}>
                <Text style={styles.changeButton}>Change</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Full Name</Text>
              <TextInput
                style={[
                  styles.textInput,
                  validated && !address.fullName && styles.errorInput
                ]}
                value={address.fullName}
                onChangeText={text => handleInputChange('fullName', text)}
                placeholder="Enter full name"
              />
              {validated && !address.fullName && (
                <Text style={styles.errorText}>This field is required</Text>
              )}
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Phone</Text>
              <TextInput
                style={[
                  styles.textInput,
                  validated && !address.phone && styles.errorInput,
                  validated && address.phone && !validatePhone(address.phone) && styles.errorInput
                ]}
                value={address.phone}
                onChangeText={text => handleInputChange('phone', text)}
                placeholder="Enter 10-digit phone number"
                keyboardType="phone-pad"
                maxLength={10}
              />
              {validated && !address.phone && (
                <Text style={styles.errorText}>This field is required</Text>
              )}
              {validated && address.phone && !validatePhone(address.phone) && (
                <Text style={styles.errorText}>Please enter a valid 10-digit phone number</Text>
              )}
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Street Address</Text>
              <TextInput
                style={[
                  styles.textInput,
                  validated && !address.street && styles.errorInput
                ]}
                value={address.street}
                onChangeText={text => handleInputChange('street', text)}
                placeholder="Enter street address"
              />
              {validated && !address.street && (
                <Text style={styles.errorText}>This field is required</Text>
              )}
            </View>

            <View style={styles.row}>
              <View style={[styles.inputGroup, { flex: 1, marginRight: 8 }]}>
                <Text style={styles.inputLabel}>City</Text>
                <TextInput
                  style={[
                    styles.textInput,
                    validated && !address.city && styles.errorInput
                  ]}
                  value={address.city}
                  onChangeText={text => handleInputChange('city', text)}
                  placeholder="Enter city"
                />
                {validated && !address.city && (
                  <Text style={styles.errorText}>This field is required</Text>
                )}
              </View>

              <View style={[styles.inputGroup, { flex: 1 }]}>
                <Text style={styles.inputLabel}>State</Text>
                <TextInput
                  style={[
                    styles.textInput,
                    validated && !address.state && styles.errorInput
                  ]}
                  value={address.state}
                  onChangeText={text => handleInputChange('state', text)}
                  placeholder="Enter state"
                />
                {validated && !address.state && (
                  <Text style={styles.errorText}>This field is required</Text>
                )}
              </View>
            </View>

            <View style={styles.row}>
              <View style={[styles.inputGroup, { flex: 1, marginRight: 8 }]}>
                <Text style={styles.inputLabel}>zip</Text>
                <TextInput
                  style={[
                    styles.textInput,
                    validated && !address.zip && styles.errorInput,
                    validated && address.zip && !validatezip(address.zip) && styles.errorInput
                  ]}
                  value={address.zip}
                  onChangeText={text => handleInputChange('zip', text)}
                  placeholder="Enter 6-digit pincode"
                  keyboardType="number-pad"
                  maxLength={6}
                />
                {validated && !address.zip && (
                  <Text style={styles.errorText}>This field is required</Text>
                )}
                {validated && address.zip && !validatezip(address.zip) && (
                  <Text style={styles.errorText}>Please enter a valid 6-digit zip</Text>
                )}
              </View>

              <View style={[styles.inputGroup, { flex: 1 }]}>
                <Text style={styles.inputLabel}>Country</Text>
                <TextInput
                  style={styles.textInput}
                  value={address.country}
                  onChangeText={text => handleInputChange('country', text)}
                  placeholder="Enter country"
                />
              </View>
            </View>

            <TouchableOpacity
              style={styles.placeOrderButton}
              onPress={handleProceedToPayment}
              disabled={isLoading}
            >
              {isLoading ? (
                <ActivityIndicator color="#FFF" />
              ) : (
                <Text style={styles.orderButtonText}>
                  Place Order - ₹{cart.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2)}
                </Text>
              )}
            </TouchableOpacity>
          </View>
        )}

        {error && <Text style={styles.errorMessage}>{error}</Text>}
      </ScrollView>
    </View>
  );
};
const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scrollContainer: {
    padding: 16,
    paddingBottom: 32,
  },
  authContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  authText: {
    fontSize: 18,
    marginBottom: 20,
  },
  authButton: {
    backgroundColor: '#007bff',
    padding: 15,
    borderRadius: 8,
    minWidth: 200,
  },
  authButtonText: {
    color: 'white',
    fontSize: 16,
    textAlign: 'center',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    fontSize: 18,
    marginBottom: 20,
  },
  continueButton: {
    backgroundColor: '#007bff',
    padding: 15,
    borderRadius: 8,
    minWidth: 200,
  },
  continueButtonText: {
    color: 'white',
    fontSize: 16,
    textAlign: 'center',
  },
  section: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#333',
  },
  itemContainer: {
    flexDirection: 'row',
    marginBottom: 12,
    alignItems: 'center',
  },
  productImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 12,
  },
  itemDetails: {
    flex: 1,
  },
  productName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  productPrice: {
    fontSize: 16,
    color: '#007bff',
    fontWeight: 'bold',
    marginBottom: 4,
  },
  productQuantity: {
    fontSize: 14,
    color: '#6c757d',
  },
  paymentMethodContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  paymentMethodButton: {
    flex: 1,
    padding: 15,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    marginHorizontal: 5,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  selectedPaymentMethod: {
    borderColor: '#4CAF50',
    backgroundColor: '#E8F5E9',
  },
  addressOptionCard: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  addressOptionContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  addressIcon: {
    marginRight: 12,
  },
  addressTextContainer: {
    flex: 1,
  },
  addressOptionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  addressText: {
    fontSize: 14,
    color: '#6c757d',
  },
  addressPhone: {
    fontSize: 14,
    color: '#6c757d',
    marginTop: 4,
  },
  useThisButton: {
    color: '#64C3F9',
    fontWeight: 'bold',
  },
  addressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  changeButton: {
    color: '#64C3F9',
    fontWeight: 'bold',
  },
  addressCard: {
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
  },
  addressName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  addressDetail: {
    fontSize: 14,
    marginBottom: 4,
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    color: '#495057',
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#ced4da',
    borderRadius: 6,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#f8f9fa',
  },
  errorInput: {
    borderColor: '#dc3545',
  },
  errorText: {
    color: '#dc3545',
    fontSize: 12,
    marginTop: 4,
  },
  row: {
    flexDirection: 'row',
  },
  placeOrderButton: {
    backgroundColor: '#4CAF50',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    marginTop: 16,
  },
  orderButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  errorMessage: {
    color: '#dc3545',
    textAlign: 'center',
    marginTop: 16,
    fontSize: 16,
  },
  // Enhanced Success Animation Styles
  successContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f8ff',
    position: 'relative',
  },
  successBackground: {
    position: 'absolute',
    width: width * 2,
    height: height * 2,
    borderRadius: width,
    backgroundColor: 'rgba(76, 175, 80, 0.1)',
    top: -height / 2,
    left: -width / 2,
  },
  sparkleContainer: {
    position: 'absolute',
    width: width,
    height: height,
  },
  sparkle: {
    position: 'absolute',
    width: 8,
    height: 8,
    backgroundColor: '#FFD700',
    borderRadius: 4,
    shadowColor: '#FFD700',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 4,
    elevation: 5,
  },
  rotatingBackground: {
    position: 'absolute',
    width: 300,
    height: 300,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rotatingCircle1: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    borderWidth: 2,
    borderColor: 'rgba(76, 175, 80, 0.3)',
    borderStyle: 'dashed',
  },
  rotatingCircle2: {
    position: 'absolute',
    width: 150,
    height: 150,
    borderRadius: 75,
    borderWidth: 1,
    borderColor: 'rgba(129, 199, 132, 0.4)',
    borderStyle: 'dotted',
  },
  rotatingCircle3: {
    position: 'absolute',
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 1,
    borderColor: 'rgba(165, 214, 167, 0.5)',
  },
  successBox: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 40,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
    minWidth: width * 0.8,
    maxWidth: width * 0.9,
  },
  checkmarkContainer: {
    marginBottom: 20,
    padding: 10,
    borderRadius: 60,
    backgroundColor: 'rgba(76, 175, 80, 0.1)',
  },
  successTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#2E7D32',
    textAlign: 'center',
  },
  successMessage: {
    fontSize: 18,
    marginBottom: 8,
    color: '#4CAF50',
    textAlign: 'center',
    fontWeight: '500',
  },
  successSubMessage: {
    fontSize: 14,
    marginBottom: 20,
    color: '#6c757d',
    textAlign: 'center',
  },
  orderSummary: {
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    padding: 16,
    width: '100%',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 20,
  },
  orderTotal: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginBottom: 4,
  },
  orderItems: {
    fontSize: 14,
    color: '#6c757d',
  },
  continueShoppingButton: {
    backgroundColor: '#4CAF50',
    borderRadius: 25,
    paddingVertical: 12,
    paddingHorizontal: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#4CAF50',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  continueShoppingText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});
export default CheckoutPage;