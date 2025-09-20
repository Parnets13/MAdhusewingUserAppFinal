import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Modal,
  StyleSheet,
  FlatList,
  ActivityIndicator,
} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import Toast from "react-native-toast-message";
import Navbar1 from "./Navbar";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useNavigation } from "@react-navigation/native";
import axios from "axios";

const filters = [
  {
    id: "brand",
    name: "Brand",
    options: [
      { value: "brother", label: "Brother" },
      { value: "singer", label: "Singer" },
    ],
  },
  {
    id: "price",
    name: "Price",
    options: [
      { value: "under-20000", label: "Under ₹20,000" },
      { value: "20000-30000", label: "₹20,000 - ₹30,000" },
      { value: "over-30000", label: "Over ₹30,000" },
    ],
  },
  {
    id: "features",
    name: "Features",
    options: [
      { value: "stitching", label: "Stitching" },
      { value: "overlocking", label: "Overlocking" },
      { value: "embroidery", label: "Embroidery" },
    ],
  },
];

const ProductPage = () => {
  const [filterVisible, setFilterVisible] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState({
    brand: [],
    price: [],
    features: [],
  });
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const { cart, addToCart } = useCart();
  const { wishlist, addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const navigation = useNavigation();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await axios.get("https://madhu-backend.onrender.com/api/products");
      setProducts(response.data.products);
    } catch (error) {
      console.error("Error fetching products:", error);
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Failed to load products',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchProducts();
    setRefreshing(false);
  };

  const getImageUrl = (image) => {
    if (!image) return 'https://via.placeholder.com/150';
    if (typeof image === 'string') {
      return `https://madhu-backend.onrender.com/uploads/${image}`;
    }
    if (image?.url) {
      return `https://madhu-backend.onrender.com/uploads/${image.url}`;
    }
    return 'https://via.placeholder.com/150';
  };

  const handleFilterChange = (filterId, value) => {
    setSelectedFilters((prevFilters) => {
      const currentValues = prevFilters[filterId] || [];
      if (currentValues.includes(value)) {
        return {
          ...prevFilters,
          [filterId]: currentValues.filter((v) => v !== value),
        };
      } else {
        return {
          ...prevFilters,
          [filterId]: [...currentValues, value],
        };
      }
    });
  };

  const clearFilters = () => {
    setSelectedFilters({
      brand: [],
      price: [],
      features: [],
    });
  };

  const filteredProducts = products.filter((product) => {
    return Object.entries(selectedFilters).every(([filterType, selectedValues]) => {
      if (!selectedValues || selectedValues.length === 0) return true;
      switch (filterType) {
        case "brand":
          return selectedValues.includes(product.brand);
        case "price":
          const price = product.price;
          return selectedValues.some((range) => {
            switch (range) {
              case "under-20000":
                return price < 20000;
              case "20000-30000":
                return price >= 20000 && price < 30000;
              case "over-30000":
                return price >= 30000;
              default:
                return true;
            }
          });
        case "features":
          return selectedValues.some((val) =>
            product.features.map((f) => f.toLowerCase()).includes(val)
          );
        default:
          return true;
      }
    });
  });

  const handleAddToCart = (product) => {
    const cartProduct = {
      _id: product._id,
      name: product.name,
      price: product.price,
      images: product.images,
      quantity: 1,
      features: product.features,
      type: product.type,
      brand: product.brand
    };

    addToCart(cartProduct);
    Toast.show({
      type: "success",
      text1: "Added to Cart",
      text2: `${product.name} has been added to your cart.`,
      visibilityTime: 2000,
      autoHide: true,
      topOffset: 50
    });
  };

  const handleAddToWishlist = (product) => {
    if (isInWishlist(product._id)) {
      removeFromWishlist(product._id);
      Toast.show({
        type: "error",
        text1: "Removed from Wishlist",
        text2: `${product.name} has been removed from your wishlist.`,
        visibilityTime: 2000,
        autoHide: true,
        topOffset: 50
      });
    } else {
      addToWishlist(product);
      Toast.show({
        type: "success",
        text1: "Added to Wishlist",
        text2: `${product.name} has been added to your wishlist.`,
        visibilityTime: 2000,
        autoHide: true,
        topOffset: 50
      });
    }
  };

  const handleImagePress = (product) => {
    navigation.navigate("DescriptionScreen", { product });
  };

  const renderProductItem = ({ item }) => (
    <View style={styles.card}>
      <TouchableOpacity
        style={styles.wishlistIcon}
        onPress={() => handleAddToWishlist(item)}
      >
        <Icon
          name={isInWishlist(item._id) ? "heart" : "heart-outline"}
          size={24}
          color="#ff4d4d"
        />
      </TouchableOpacity>
      <TouchableOpacity onPress={() => handleImagePress(item)}>
        <Image
          source={{ uri: getImageUrl(item.images[0]) }}
          style={styles.image}
          resizeMode="contain"
          onError={() => console.log('Image load failed')}
        />
      </TouchableOpacity>
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.type}>{item.type}</Text>
      <View style={styles.priceContainer}>
        <Icon name="pricetag" size={16} color="#26A0D1" />
        <Text style={styles.price}>₹{item.price.toLocaleString()}</Text>
      </View>
      <View style={styles.featuresContainer}>
        {item.features.map((feature, index) => (
          <Text key={index} style={styles.feature}>
            • {feature}
          </Text>
        ))}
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

  if (loading && !refreshing) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#26A0D1" />
        <Text style={styles.loadingText}>Loading products...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Navbar1 style={styles.navbar1} />

      <FlatList
        data={filteredProducts}
        renderItem={renderProductItem}
        keyExtractor={(item) => item._id}
        numColumns={2}
        contentContainerStyle={styles.productList}
        refreshing={refreshing}
        onRefresh={handleRefresh}
      />

      <TouchableOpacity
        style={styles.filterButton}
        onPress={() => setFilterVisible(true)}
      >
        <Icon name="filter" size={20} color="#fff" />
      </TouchableOpacity>

      <Modal
        animationType="slide"
        transparent={true}
        visible={filterVisible}
        onRequestClose={() => setFilterVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Filter Products</Text>
            <TouchableOpacity style={styles.clearFiltersButton} onPress={clearFilters}>
              <Text style={styles.clearFiltersText}>Clear All Filters</Text>
            </TouchableOpacity>
            {filters.map((filter) => (
              <View key={filter.id} style={styles.filterSection}>
                <Text style={styles.filterName}>{filter.name}</Text>
                {filter.options.map((option) => (
                  <TouchableOpacity
                    key={option.value}
                    style={styles.filterOption}
                    onPress={() => handleFilterChange(filter.id, option.value)}
                  >
                    <Text>{option.label}</Text>
                    {selectedFilters[filter.id].includes(option.value) && (
                      <Icon name="checkmark" size={15} color="#26A0D1" />
                    )}
                  </TouchableOpacity>
                ))}
              </View>
            ))}
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setFilterVisible(false)}
            >
              <Text style={styles.closeText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Toast ref={(ref) => Toast.setRef(ref)} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 5,
    backgroundColor: "#EFFBFF",
    marginTop: 10,
  },
  navbar1: {
    marginBottom: 10,
  },
  productList: {
    paddingHorizontal: 5,
    paddingBottom: 80,
  },
  card: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 15,
    margin: 5,
    elevation: 5,
    maxWidth: "48%",
  },
  wishlistIcon: {
    position: "absolute",
    top: 10,
    right: 10,
    zIndex: 1,
  },
  image: {
    width: "100%",
    height: 120,
    resizeMode: "contain",
    backgroundColor: "#f5f5f5",
  },
  name: {
    fontSize: 14,
    fontWeight: "bold",
    marginTop: 5,
  },
  type: {
    color: "#666",
    fontSize: 12,
  },
  priceContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 5,
  },
  price: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#26A0D1",
    marginLeft: 5,
  },
  featuresContainer: {
    marginTop: 5,
  },
  feature: {
    fontSize: 10,
    color: "#333",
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
  },
  addToCartText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 12,
    marginLeft: 5,
  },
  filterButton: {
    position: "absolute",
    bottom: 20,
    right: 20,
    backgroundColor: "#26A0D1",
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  modalContent: {
    backgroundColor: "#fff",
    width: "90%",
    padding: 20,
    borderRadius: 10,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  clearFiltersButton: {
    backgroundColor: "#ff4d4d",
    padding: 10,
    borderRadius: 5,
    alignItems: "center",
    marginBottom: 10,
  },
  clearFiltersText: {
    color: "#fff",
    fontWeight: "bold",
  },
  filterSection: {
    marginBottom: 10,
  },
  filterName: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 5,
  },
  filterOption: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
  },
  closeButton: {
    marginTop: 10,
    backgroundColor: "#26A0D1",
    padding: 10,
    borderRadius: 5,
    alignItems: "center",
  },
  closeText: {
    color: "#fff",
    fontWeight: "bold",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#EFFBFF',
  },
  loadingText: {
    marginTop: 10,
    color: '#26A0D1',
  },
});

export default ProductPage;