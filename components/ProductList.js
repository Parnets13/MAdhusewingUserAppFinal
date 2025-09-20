import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  ToastAndroid,
  ActivityIndicator
} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import axios from "axios";

const ProductList = () => {
  const navigation = useNavigation();
  const { addToCart } = useCart();
  const { wishlist, toggleWishlist } = useWishlist();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Function to properly construct image URL
  const getImageUrl = (image) => {
    if (!image) return 'https://via.placeholder.com/150';

    // If image is a string (filename)
    if (typeof image === 'string') {
      return `https://madhu-backend.onrender.com/uploads/${image}`;
    }

    // If image is an object with url property
    if (image.url) {
      return `https://madhu-backend.onrender.com/uploads/${image.url}`;
    }

    // Fallback placeholder
    return 'https://via.placeholder.com/150';
  };

  // Fetch products from API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get("https://madhu-backend.onrender.com/api/products");
        setProducts(response.data.products);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
        ToastAndroid.showWithGravity(
          "Failed to load products. Please try again later.",
          ToastAndroid.SHORT,
          ToastAndroid.CENTER
        );
      }
    };

    fetchProducts();
  }, []);

  const handleWishlistToggle = (product) => {
    toggleWishlist(product);
    const isInWishlist = wishlist.some((item) => item._id === product._id);
    const message = isInWishlist
      ? "❌ Removed from Wishlist! Hope to see it again! ❤️"
      : "💖 Added to Wishlist! Your favorites just got better! ✨";

    ToastAndroid.showWithGravity(message, ToastAndroid.SHORT, ToastAndroid.TOP);
  };

  const handleAddToCart = (product) => {
    addToCart({
      ...product,
      quantity: 1 // Ensure quantity is set
    });
    ToastAndroid.showWithGravity(
      "🛍️ Added to Cart! Get ready to checkout! 🛒",
      ToastAndroid.SHORT,
      ToastAndroid.TOP
    );
  };

  const handleProductPress = (product) => {
    navigation.navigate("ProductPage", { productId: product._id });
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <TouchableOpacity
        style={styles.wishlistIcon}
        onPress={() => handleWishlistToggle(item)}
      >
        <Icon
          name={wishlist.some((p) => p._id === item._id) ? "heart" : "heart-outline"}
          size={24}
          color="#ff4d4d"
        />
      </TouchableOpacity>

      <TouchableOpacity onPress={() => handleProductPress(item)}>
        <Image
          source={{ uri: getImageUrl(item.images?.[0]) }}
          style={styles.image}
          resizeMode="contain"
          onError={() => console.log('Image failed to load')}
        />
      </TouchableOpacity>

      <Text style={styles.name} numberOfLines={2}>{item.name}</Text>

      <View style={styles.priceContainer}>
        <Text style={styles.price}>₹{item.price}</Text>
        {item.originalPrice && (
          <>
            <Text style={styles.originalPrice}>₹{item.originalPrice}</Text>
            <Text style={styles.discount}>{item.discount}% OFF</Text>
          </>
        )}
      </View>

      <TouchableOpacity
        style={styles.addToCartButton}
        onPress={() => handleAddToCart(item)}
      >
        <Icon name="cart" size={16} color="#fff" />
        <Text style={styles.addToCartText}>Add to Cart</Text>
      </TouchableOpacity>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#26A0D1" />
        <Text style={styles.loadingText}>Loading products...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity
          style={styles.retryButton}
          onPress={() => {
            setLoading(true);
            setError(null);
            fetchProducts();
          }}
        >
          <Text style={styles.retryButtonText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Explore Our Sewing Machine Collection</Text>
      <FlatList
        data={products}
        renderItem={renderItem}
        keyExtractor={(item) => item._id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EFFBFF",
    padding: 10,
    marginBottom: 70,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#EFFBFF",
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: "#26A0D1",
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#EFFBFF",
    padding: 20,
  },
  errorText: {
    fontSize: 16,
    color: "#ff4444",
    textAlign: "center",
    marginBottom: 20,
  },
  retryButton: {
    backgroundColor: "#26A0D1",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 5,
  },
  retryButtonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  heading: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 15,
    color: "#333",
  },
  listContent: {
    paddingBottom: 20,
  },
  row: {
    justifyContent: "space-between",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    width: "48%",
    alignItems: "center",
    elevation: 5,
    position: "relative",
  },
  wishlistIcon: {
    position: "absolute",
    top: 10,
    right: 10,
    zIndex: 1,
  },
  image: {
    width: 120,
    height: 120,
    marginBottom: 10,
    backgroundColor: '#f5f5f5', // Background while loading
  },
  name: {
    fontSize: 14,
    fontWeight: "bold",
    textAlign: "center",
    height: 40,
  },
  priceContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 5,
    flexWrap: "wrap",
    justifyContent: "center",
  },
  price: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#26A0D1",
    marginRight: 5,
  },
  originalPrice: {
    fontSize: 14,
    color: "#999",
    textDecorationLine: "line-through",
    marginRight: 5,
  },
  discount: {
    fontSize: 14,
    color: "#4CAF50",
    fontWeight: "bold",
  },
  addToCartButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#26A0D1",
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 5,
    marginTop: 10,
    width: "100%",
  },
  addToCartText: {
    color: "#fff",
    fontWeight: "bold",
    marginLeft: 5,
  },
});

export default ProductList;