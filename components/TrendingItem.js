import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Dimensions,
  ActivityIndicator,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import FontAwesome from "react-native-vector-icons/FontAwesome";
import Feather from "react-native-vector-icons/Feather";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import Toast from "react-native-toast-message";
import axios from "axios";

const { width } = Dimensions.get("window");

const TrendingItems = () => {
  const navigation = useNavigation();
  const { addToCart } = useCart();
  const { wishlist, addToWishlist, removeFromWishlist, isInWishlist } =
    useWishlist();
  const [trendingProducts, setTrendingProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTrendingProducts = async () => {
      try {
        const response = await axios.get(
          "https://madhusewingmachines.com/api/products/trending"
        );
        const products =
          response.data.products ||
          response.data.data ||
          (Array.isArray(response.data) ? response.data : []);
        setTrendingProducts(products);
      } catch (error) {
        console.error("Error fetching trending products:", error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTrendingProducts();
  }, []);

  const handleAddToCart = (product) => {
    if (!product || !product._id) {
      Toast.show({
        type: "error",
        text1: "Error",
        text2: "Invalid product. Please try again.",
        position: "top",
        visibilityTime: 2000,
      });
      return;
    }
    addToCart(product);
    Toast.show({
      type: "success",
      text1: "Added to Cart!",
      text2: "🛒 Product added to your cart",
      position: "top",
      visibilityTime: 2000,
    });
  };

  const handleWishlistToggle = async (product) => {
    if (!product || !product._id) {
      Toast.show({
        type: "error",
        text1: "Error",
        text2: "Invalid product. Please try again.",
        position: "top",
        visibilityTime: 2000,
      });
      return;
    }
    const inWishlist = isInWishlist(product._id);
    if (!inWishlist) {
      const success = await addToWishlist(product);
      if (success) {
        Toast.show({
          type: "success",
          text1: "Added to Wishlist!",
          text2: "❤️ Product added to wishlist",
          position: "top",
          visibilityTime: 2000,
        });
      }
    } else {
      const success = await removeFromWishlist(product._id);
      if (success) {
        Toast.show({
          type: "error",
          text1: "Removed from Wishlist!",
          text2: "💔 Product removed from wishlist",
          position: "top",
          visibilityTime: 2000,
        });
      }
    }
  };

  const handleImageClick = (product) => {
    if (!product || !product._id) {
      Toast.show({
        type: "error",
        text1: "Error",
        text2: "Invalid product. Please try again.",
        position: "top",
        visibilityTime: 2000,
      });
      return;
    }
    navigation.navigate("DescriptionScreen", { product });
  };

  if (loading) {
    return (
      <View style={[styles.container, styles.center]}>
        <ActivityIndicator size="large" color="#64C3F9" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={[styles.container, styles.center]}>
        <Text style={styles.errorText}>Error loading trending products</Text>
        <Text style={styles.errorMessage}>{String(error)}</Text>
      </View>
    );
  }

  if (!trendingProducts || trendingProducts.length === 0) {
    return (
      <View style={[styles.container, styles.center]}>
        <Text style={styles.errorText}>No trending products found</Text>
      </View>
    );
  }

  const renderItem = ({ item }) => {
    const inWishlist = isInWishlist(item._id);
    const mainImage = item.images?.[0] || {};

    return (
      <View style={styles.card}>
        <TouchableOpacity
          style={styles.wishlistIcon}
          onPress={() => handleWishlistToggle(item)}
        >
          <FontAwesome
            name={inWishlist ? "heart" : "heart-o"}
            size={24}
            color={inWishlist ? "red" : "#ccc"}
          />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => handleImageClick(item)}>
          <Image
            source={{
              uri: mainImage.url
                ? `https://madhusewingmachines.com/uploads/${mainImage.url}`
                : "https://via.placeholder.com/150",
            }}
            style={styles.productImage}
          />
        </TouchableOpacity>

        <View style={styles.productInfo}>
          <Text style={styles.productName} numberOfLines={2}>
            {item.name}
          </Text>
          <Text style={styles.productType} numberOfLines={1}>
            {item.type}
          </Text>

          <View style={styles.priceContainer}>
            <Text style={styles.price}>₹{item.price}</Text>
            {item.originalPrice && (
              <>
                <Text style={styles.originalPrice}>₹{item.originalPrice}</Text>
                {item.discount && (
                  <Text style={styles.discount}>({item.discount})</Text>
                )}
              </>
            )}
          </View>
        </View>

        <TouchableOpacity
          style={styles.addToCartButton}
          onPress={() => handleAddToCart(item)}
        >
          <Text style={styles.addToCartText}>Add to Cart</Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.headingContainer}>
        <View style={styles.titleRow}>
        
          <Text style={styles.heading}>✨ Trending Items ✨</Text>
        </View>
        <View style={styles.underline} />
      </View>

      <FlatList
        data={trendingProducts}
        renderItem={renderItem}
        keyExtractor={(item) => item._id.toString()}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.flatListContent}
        nestedScrollEnabled={true}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EFFBFF",
    paddingVertical: 20,
  },
  center: {
    justifyContent: "center",
    alignItems: "center",
  },
  headingContainer: {
    alignItems: "center",
    marginBottom: 20,
  },
  heading: {
    fontSize: 24,
    fontWeight: "800",
    textAlign: "center",
    letterSpacing: 0.5,
    color: "#000",
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  underline: {
    width: 120,
    height: 4,
    backgroundColor: "#000",
    marginTop: 10,
    borderRadius: 4,
  },
  errorText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#ff4d4d",
    marginBottom: 10,
  },
  errorMessage: {
    fontSize: 14,
    color: "#666",
  },
  flatListContent: {
    paddingLeft: 15,
    paddingRight: 5,
  },
  card: {
    width: width * 0.45,
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 15,
    marginHorizontal: 8,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
    position: "relative",
    marginBottom: 20,
  },
  wishlistIcon: {
    position: "absolute",
    top: 10,
    right: 10,
    zIndex: 2,
    backgroundColor: "white",
    borderRadius: 15,
    padding: 5,
  },
  productImage: {
    width: width * 0.35,
    height: 150,
    resizeMode: "contain",
    marginBottom: 10,
  },
  productInfo: {
    width: "100%",
    alignItems: "center",
    marginBottom: 10,
  },
  productName: {
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 5,
    color: "#000",
  },
  productType: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    marginBottom: 5,
  },
  priceContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    flexWrap: "wrap",
  },
  price: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#000",
    marginRight: 5,
  },
  originalPrice: {
    fontSize: 14,
    textDecorationLine: "line-through",
    color: "#999",
    marginRight: 5,
  },
  discount: {
    fontSize: 14,
    color: "green",
    fontWeight: "bold",
  },
  addToCartButton: {
    backgroundColor: "#64C3F9",
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 15,
    width: "100%",
    alignItems: "center",
  },
  addToCartText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});

export default TrendingItems;