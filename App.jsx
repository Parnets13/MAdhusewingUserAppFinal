
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { Provider as PaperProvider } from 'react-native-paper';
import StackNavigator from './navigation/StackNavigator';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { CheckoutProvider } from './context/CheckoutContext';


const App = () => {
  return (     
    <CheckoutProvider>
    <WishlistProvider>
    <CartProvider>
    <PaperProvider>
      <NavigationContainer>
        <StackNavigator />
      </NavigationContainer>
      </PaperProvider>  
      </CartProvider> 
      </WishlistProvider>  
      </CheckoutProvider>
  );
};

export default App;
