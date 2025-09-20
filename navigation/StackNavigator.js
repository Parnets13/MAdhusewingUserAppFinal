import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

import SplashScreen from '../screens/SplashScreen';
import LoginPage from '../screens/LoginScreen'; 
import RegisterScreen from '../screens/RegisterScreen';
import HomeScreen from '../screens/HomeScreen';
import ShopByBrand from '../components/ShopByBrand';
import ProductPage from '../components/ProductPage';
import DescriptionScreen from '../screens/DescriptionScreen';
import CheckoutScreen from '../screens/CheckoutScreen';
import ServiceRequestForm from '../components/ServiceRequest';
import CartScreen from '../screens/CartScreen';
import ProfileScreen from '../screens/ProfileScreen';
import ProfileDetails from '../components/ProfileDetails';
import WishlistScreen from "../screens/WishlistScreen"
import OrderHistoryScreen from '../components/OrderHistory';
import ServiceHistoryScreen from '../components/ServiceHistory';


const Stack = createStackNavigator();

const StackNavigator = () => {
  return (
    <Stack.Navigator initialRouteName="Splash" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="LoginPage" component={LoginPage} />
      <Stack.Screen name="HomeScreen" component={HomeScreen} />
      <Stack.Screen name="ShopByBrand" component={ShopByBrand} />
      <Stack.Screen name="ProductPage" component={ProductPage} />
      <Stack.Screen name="DescriptionScreen" component={DescriptionScreen} />
      <Stack.Screen name="CheckoutScreen" component={CheckoutScreen} />
      <Stack.Screen name="ServiceRequest" component={ServiceRequestForm} />
      <Stack.Screen name="CartScreen" component={CartScreen} />
      <Stack.Screen name="ProfileScreen" component={ProfileScreen} />
      <Stack.Screen name="ProfileDetails" component={ProfileDetails} />
      <Stack.Screen name="WishlistScreen" component={WishlistScreen} />
      <Stack.Screen name="OrderHistoryScreen" component={OrderHistoryScreen} />
      <Stack.Screen name="ServiceHistoryScreen" component={ServiceHistoryScreen} />    
      <Stack.Screen name='RegisterScreen' component={RegisterScreen}/>
    </Stack.Navigator>
  );
};
export default StackNavigator;
