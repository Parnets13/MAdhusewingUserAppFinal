import React, { createContext, useState, useEffect, useContext } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Alert } from "react-native";

export const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(false);

  // AsyncStorage key for wishlist
  const WISHLIST_STORAGE_KEY = "@wishlist";

  // Load wishlist from AsyncStorage on mount
  useEffect(() => {
    const initializeWishlist = async () => {
      try {
        setLoading(true);
        const storedWishlist = await AsyncStorage.getItem(WISHLIST_STORAGE_KEY);
        if (storedWishlist) {
          setWishlist(JSON.parse(storedWishlist));
        }
      } catch (error) {
        console.error("Error loading wishlist from AsyncStorage:", error);
        Alert.alert("Error", "Failed to load wishlist");
      } finally {
        setLoading(false);
      }
    };

    initializeWishlist();
  }, []);

  // Save wishlist to AsyncStorage
  const saveWishlistToStorage = async (newWishlist) => {
    try {
      await AsyncStorage.setItem(
        WISHLIST_STORAGE_KEY,
        JSON.stringify(newWishlist)
      );
    } catch (error) {
      console.error("Error saving wishlist to AsyncStorage:", error);
      Alert.alert("Error", "Failed to save wishlist");
    }
  };

  // Add product to wishlist
  const addToWishlist = async (product) => {
    try {
      // Check if product is already in wishlist
      if (wishlist.some((item) => item._id === product._id)) {
        return false; // Product already exists
      }

      // Update local state and AsyncStorage
      const updatedWishlist = [...wishlist, product];
      setWishlist(updatedWishlist);
      await saveWishlistToStorage(updatedWishlist);
      return true;
    } catch (error) {
      console.error("Error adding to wishlist:", error);
      Alert.alert("Error", "Failed to add to wishlist");
      return false;
    }
  };

  // Remove product from wishlist
  const removeFromWishlist = async (productId) => {
    try {
      // Update local state and AsyncStorage
      const updatedWishlist = wishlist.filter((item) => item._id !== productId);
      setWishlist(updatedWishlist);
      await saveWishlistToStorage(updatedWishlist);
      return true;
    } catch (error) {
      console.error("Error removing from wishlist:", error);
      Alert.alert("Error", "Failed to remove from wishlist");
      return false;
    }
  };

  // Check if product is in wishlist
  const isInWishlist = (productId) => {
    return wishlist.some((item) => item._id === productId);
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
        loading,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => useContext(WishlistContext);