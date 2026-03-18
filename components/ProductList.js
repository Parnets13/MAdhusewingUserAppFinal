import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  ToastAndroid,
  ActivityIndicator,
  Dimensions
} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import axios from "axios";

const { width } = Dimensions.get('window');

const ProductList = () => {
  const navigation = useNavigation();
  const { addToCart } = useCart();
  const { wishlist, addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Function to properly construct image URL
  const getImageUrl = (image) => {
    if (!image) return 'https://via.placeholder.com/150';

    // If image is a string (filename)
    if (typeof image === 'string') {
      return `https://madhusewingmachines.com/uploads/${image}`;
    }

    // If image is an object with url property
    if (image.url) {
      return `https://madhusewingmachines.com/uploads/${image.url}`;
    }

    // Fallback placeholder
    return 'https://via.placeholder.com/150';
  };

  // Fetch products from API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get("https://madhusewingmachines.com/api/products");
        console.log('Products fetched:', response.data.products?.length || 0);
        console.log('First product:', JSON.stringify(response.data.products?.[0], null, 2));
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

  const handleWishlistToggle = async (product) => {
    if (!product || !product._id) {
      ToastAndroid.showWithGravity(
        "Invalid product. Please try again.",
        ToastAndroid.SHORT,
        ToastAndroid.TOP
      );
      return;
    }
    const inList = isInWishlist(product._id);
    if (inList) {
      const success = await removeFromWishlist(product._id);
      if (success) {
        ToastAndroid.showWithGravity("❌ Removed from Wishlist", ToastAndroid.SHORT, ToastAndroid.TOP);
      }
    } else {
      const success = await addToWishlist(product);
      if (success) {
        ToastAndroid.showWithGravity("❤️ Added to Wishlist", ToastAndroid.SHORT, ToastAndroid.TOP);
      }
    }
  };

  const handleAddToCart = (product) => {
    if (!product || !product._id) {
      ToastAndroid.showWithGravity(
        "Invalid product. Please try again.",
        ToastAndroid.SHORT,
        ToastAndroid.TOP
      );
      return;
    }
    addToCart({
      ...product,
      quantity: 1, // Ensure quantity is set
      type: 'product' // Explicitly set type to 'product' (overrides product.type which is category)
    });
    ToastAndroid.showWithGravity(
      "🛍️ Added to Cart! Get ready to checkout! 🛒",
      ToastAndroid.SHORT,
      ToastAndroid.TOP
    );
  };

  const formatDiscount = (discount) => {
    if (discount === undefined || discount === null || discount === '') return '';
    const raw = String(discount).trim();
    // Extract leading number portion (e.g., "44%", "44 %", "44 percent")
    const match = raw.match(/\d+/);
    const num = match ? match[0] : raw.replace(/[^0-9]/g, '');
    if (!num) return '';
    return `${num}% OFF`;
  };

  const handleProductPress = (product) => {
    if (!product || !product._id) {
      ToastAndroid.showWithGravity(
        "Invalid product. Please try again.",
        ToastAndroid.SHORT,
        ToastAndroid.TOP
      );
      return;
    }
    navigation.navigate("ProductPage", { productId: product._id });
  };

  const renderItem = ({ item }) => {
    // Safety check - ensure item exists and has required fields
    if (!item || !item._id) {
      return null;
    }

    // Ensure all values are safe to render
    const itemName = item.name ? String(item.name) : 'Unnamed Product';
    const itemPrice = item.price ? String(item.price) : '0';
    const itemOriginalPrice = item.originalPrice ? String(item.originalPrice) : null;
    const itemDiscount = formatDiscount(item.discount);

    return (
    <View style={styles.card}>
      <TouchableOpacity
        style={styles.wishlistIcon}
        onPress={() => handleWishlistToggle(item)}
      >
        <Icon
          name={isInWishlist(item._id) ? "heart" : "heart-outline"}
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

      <Text style={styles.name} numberOfLines={2}>
        {itemName}
      </Text>

      <View style={styles.priceContainer}>
        <Text style={styles.price}>₹{itemPrice}</Text>
        {itemOriginalPrice && (
          <>
            <Text style={styles.originalPrice}>₹{itemOriginalPrice}</Text>
            {itemDiscount && (
              <Text style={styles.discount}>{itemDiscount}</Text>
            )}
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
  };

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
      {products && products.length > 0 ? (
        <FlatList
          data={products.filter(p => p && p._id && p.name)} // Filter out invalid products
          renderItem={renderItem}
          keyExtractor={(item) => item._id}
          numColumns={2}
          key={'two-column'} // Add key to force re-render when numColumns changes
          contentContainerStyle={styles.listContent}
          scrollEnabled={false}
          nestedScrollEnabled={true}
        />
      ) : (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No products available</Text>
        </View>
      )}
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
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  emptyText: {
    fontSize: 16,
    color: "#666",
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
    marginHorizontal: 5,
    width: (width - 40) / 2, // Calculate width for 2 columns with margins
    alignItems: "center",
    elevation: 0,
    shadowColor: 'transparent',
    shadowOpacity: 0,
    shadowRadius: 0,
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
    backgroundColor: 'transparent',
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