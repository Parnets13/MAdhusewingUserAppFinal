import React, { createContext, useState, useContext, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  // Load cart from storage
  useEffect(() => {
    const loadCart = async () => {
      try {
        const jsonValue = await AsyncStorage.getItem('@cart');
        return jsonValue != null ? setCart(JSON.parse(jsonValue)) : [];
      } catch(e) {
        console.error('Failed to load cart', e);
      }
    };
    loadCart();
  }, []);

  // Save cart to storage
  useEffect(() => {
    const saveCart = async () => {
      try {
        const jsonValue = JSON.stringify(cart);
        await AsyncStorage.setItem('@cart', jsonValue);
      } catch (e) {
        console.error('Failed to save cart', e);
      }
    };
    saveCart();
  }, [cart]);

  // Refresh cart prices from API (call this before checkout)
  const refreshCartPrices = async () => {
    if (cart.length === 0) return;
    
    try {
      const response = await axios.get('https://madhusewingmachines.com/api/products');
      const products = response.data.products || response.data || [];
      
      setCart(prevCart => 
        prevCart.map(cartItem => {
          const freshProduct = products.find(p => p._id === cartItem._id);
          if (freshProduct) {
            return {
              ...cartItem,
              price: freshProduct.price,
              name: freshProduct.name,
              images: freshProduct.images,
            };
          }
          return cartItem;
        })
      );
      console.log('Cart prices refreshed from API');
    } catch (error) {
      console.error('Failed to refresh cart prices:', error);
    }
  };

  const addToCart = (product) => {
    try {
      // Debug product shape when adding to cart
      // Shows first image value exactly as received
      // Remove or comment out after verification
      // eslint-disable-next-line no-console
      console.log('ADD_TO_CART DEBUG', {
        id: product?._id,
        name: product?.name,
        firstImage: Array.isArray(product?.images) ? product.images[0] : undefined,
        type: product?.type,
      });
    } catch(e) {}
    setCart(prevCart => {
        const existingItem = prevCart.find(item => item._id === product._id); 
      if (existingItem) {
        return prevCart.map(item =>
           item._id === product._id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      // Ensure type is set correctly (default to 'product' if not specified or if it's a category)
      const itemType = (product.type === 'product' || product.type === 'embroidery-design') 
        ? product.type 
        : 'product';
      
      return [...prevCart, { ...product, quantity: 1, type: itemType }];
    });
  }; 
// In your CartContext.js
const increaseQuantity = (productId) => {
  setCart(prevCart =>
    prevCart.map(item =>
      item._id === productId // Change from item.id to item._id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    )
  );
};

const decreaseQuantity = (productId) => {
  setCart(prevCart =>
    prevCart.map(item =>
      item._id === productId // Change from item.id to item._id
        ? { ...item, quantity: Math.max(1, item.quantity - 1) }
        : item
    )
  );
};

const removeFromCart = (productId) => {
  setCart(prevCart => prevCart.filter(item => item._id !== productId)); // Change from item.id to item._id
};

const updateQuantity = (productId, newQuantity) => {
  if (newQuantity < 1) return;
  
  setCart(prevCart =>
    prevCart.map(item =>
      item._id === productId // Change from item.id to item._id
        ? { ...item, quantity: newQuantity }
        : item
    )
  );
};



  const clearCart = () => {
    setCart([]);
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems, 
        increaseQuantity,
        decreaseQuantity, 
        totalPrice,
        refreshCartPrices
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};