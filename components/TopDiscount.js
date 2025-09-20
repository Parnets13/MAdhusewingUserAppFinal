import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet, ToastAndroid } from 'react-native';
import axios from 'axios';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';

const SPACING = 10;
const CARD_WIDTH = 180;

const TopDiscount = () => {
  const { wishlist, addToWishlist, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const navigation = useNavigation();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get("https://madhu-backend.onrender.com/api/products");
        const filteredProducts = response.data.products.filter((product) => {
          return parseFloat(product.discount) > 30;
        });
        setProducts(filteredProducts);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    fetchProducts();
  }, []);

  const handleWishlistToggle = async (product) => {
    const isInWishlist = wishlist.some(item => item._id === product._id);
    
    try {
      if (isInWishlist) {
        await removeFromWishlist(product._id);
        ToastAndroid.show("💔 Removed from Wishlist!", ToastAndroid.SHORT);
      } else {
        await addToWishlist(product);
        ToastAndroid.show("❤️ Added to Wishlist!", ToastAndroid.SHORT);
      }
    } catch (error) {
      console.error("Error toggling wishlist:", error);
      ToastAndroid.show("Failed to update wishlist", ToastAndroid.SHORT);
    }
  };

  const handleAddToCart = (product) => {
    addToCart(product);
    ToastAndroid.show("🛒 Added to Cart!", ToastAndroid.SHORT);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🎉 Top Discounted Products 🎉</Text>
      <FlatList
        data={products}
        keyExtractor={(item) => item._id.toString()}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.flatListContainer}
        renderItem={({ item }) => {
          const isInWishlist = wishlist.some(wishItem => wishItem._id === item._id);
          const mainImage = item.images[0];

          return (
            <View style={styles.card}>
              {/* Product Image with Discount Badge */}
              <View style={styles.imageContainer}>
                <TouchableOpacity 
                  onPress={() => navigation.navigate("DescriptionScreen", { product: item })}
                  activeOpacity={0.8}
                >
                   <Image
                                    source={{
                                      uri: mainImage?.url
                                        ? `https://madhu-backend.onrender.com/uploads/${mainImage.url}`
                                        : "https://via.placeholder.com/150"
                                    }}
                                    style={styles.image}
                                  />
                </TouchableOpacity>
                <Text style={styles.discountBadge}>{item.discount}off</Text>
              </View>

              {/* Wishlist Button - Separate from the image touchable */}
              <TouchableOpacity 
                onPress={() => handleWishlistToggle(item)} 
                style={styles.wishlistIcon}
                activeOpacity={0.6}
              >
                <MaterialIcons
                  name={isInWishlist ? "favorite" : "favorite-border"}
                  size={22}
                  color={isInWishlist ? "red" : "gray"}
                />
              </TouchableOpacity>

              <Text style={styles.productName} numberOfLines={2}>{item.name}</Text>
              <Text style={styles.productType} numberOfLines={1}>{item.type}</Text>

              <View style={styles.priceContainer}>
                <Text style={styles.price}>₹{item.price}</Text>
                <Text style={styles.originalPrice}>₹{item.originalPrice}</Text>
              </View>

              {/* Add to Cart Button - Separate handler function */}
              <TouchableOpacity 
                style={styles.cartButton} 
                onPress={() => handleAddToCart(item)}
                activeOpacity={0.7}
              >
                <Text style={styles.cartButtonText}>Add to Cart</Text>
              </TouchableOpacity>
            </View>
          );
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 20,
    backgroundColor: "#EFFBFF",
  },
  title: {
    textAlign: "center",
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
    color: "black",
  },
  flatListContainer: {
    paddingLeft: SPACING,
  },
  card: {
    width: CARD_WIDTH,
    backgroundColor: "white",
    borderRadius: 12,
    marginHorizontal: SPACING / 2,
    padding: 15,
    borderWidth: 1,
    borderColor: "#ddd",
    overflow: "hidden",
    elevation: 0,
  },
  imageContainer: {
    position: 'relative',
  },
  discountBadge: {
    position: "absolute",
    top: -8,
    left: -5,
    backgroundColor: "red",
    color: "white",
    fontWeight: "bold",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    zIndex: 1,
  },
  wishlistIcon: {
    position: "absolute",
    top: 10,
    right: 10,
    zIndex: 2, // Ensure it's above other elements
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 5,
  },
  image: {
    width: "100%",
    height: 130,
    resizeMode: "contain",
  },
  productName: {
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 5,
  },
  productType: {
    textAlign: "center",
    color: "gray",
  },
  priceContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 5,
  },
  price: {
    fontSize: 18,
    fontWeight: "bold",
  },
  originalPrice: {
    textDecorationLine: "line-through",
    marginLeft: 5,
    color: "gray",
  },
  cartButton: {
    backgroundColor: "#64C3F9",
    borderRadius: 20,
    paddingVertical: 10,
    alignItems: "center",
    marginTop: 10,
  },
  cartButtonText: {
    color: "white",
    fontWeight: "bold",
  },
});

export default TopDiscount;