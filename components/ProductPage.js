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
import { useRoute } from "@react-navigation/native";
import Toast from "react-native-toast-message";
import Navbar from "./Navbar";
import BottomBar from "./Bottombar";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useNavigation } from "@react-navigation/native";
import axios from "axios";

// Dynamic filter options fetched from API
const PRICE_OPTIONS = [
  { value: "under-20000", label: "Under ₹20,000" },
  { value: "20000-40000", label: "₹20,000 - ₹40,000" },
  { value: "40000-60000", label: "₹40,000 - ₹60,000" },
  { value: "60000-100000", label: "₹60,000 - ₹1,00,000" },
  { value: "100000-150000", label: "₹1,00,000 - ₹1,50,000" },
  { value: "150000-200000", label: "₹1,50,000 - ₹2,00,000" },
  { value: "over-200000", label: "Over ₹2,00,000" },
];

const ProductPage = () => {
  const route = useRoute();
  const routeCategoryFilter = (route?.params?.categoryFilter || "").toString().trim().toLowerCase();
  const routeBrandFilter = (route?.params?.brandFilter || "").toString().trim().toLowerCase();
  const [filterVisible, setFilterVisible] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState({
    category: [], // single-select behavior
    brand: [],
    price: [],
  });
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [categoryOptions, setCategoryOptions] = useState([]);
  const [brandOptions, setBrandOptions] = useState([]);

  const { cart, addToCart } = useCart();
  const { wishlist, addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const navigation = useNavigation();

  useEffect(() => {
    fetchProducts();
    fetchFiltersFromApi();
  }, []);

  // Apply preselected filters from route params when present
  useEffect(() => {
    if (routeBrandFilter) {
      setSelectedFilters((prev) => ({
        ...prev,
        brand: Array.from(new Set([...(prev.brand || []), routeBrandFilter])),
      }));
    }
  }, [routeBrandFilter]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await axios.get("https://madhusewingmachines.com/api/products");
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

  const fetchFiltersFromApi = async () => {
    try {
      // Categories
      const catRes = await axios.get("https://madhusewingmachines.com/api/categories/getcategory");
      const cats = Array.isArray(catRes?.data) ? catRes.data : (catRes?.data?.data || []);
      const catOpts = cats
        .map((c) => ({
          value: (c?.name || c?.category || '').toString().trim().toLowerCase(),
          label: (c?.name || c?.category || '').toString().trim(),
        }))
        .filter((c) => c.value);
      setCategoryOptions(catOpts);

      // Brands
      const brandRes = await axios.get("https://madhusewingmachines.com/api/brands");
      const brandsArr = Array.isArray(brandRes?.data) ? brandRes.data : (brandRes?.data?.data || brandRes?.data?.brands || []);
      const brOpts = brandsArr
        .map((b) => ({
          value: (b?.name || b?.brand || '').toString().trim().toLowerCase(),
          label: (b?.name || b?.brand || '').toString().trim(),
        }))
        .filter((b) => b.value);
      setBrandOptions(brOpts);
    } catch (e) {
      // fallback silently; UI will still work with route filters
      setCategoryOptions([]);
      setBrandOptions([]);
    }
  };

  const filters = [
    {
      id: "category",
      name: "Category",
      options: categoryOptions,
    },
    {
      id: "brand",
      name: "Brand",
      options: brandOptions,
    },
    {
      id: "price",
      name: "Price",
      options: PRICE_OPTIONS,
    },
  ];

  const getImageUrl = (image) => {
    if (!image) return 'https://via.placeholder.com/150';
    if (typeof image === 'string') {
      return `https://madhusewingmachines.com/uploads/${image}`;
    }
    if (image?.url) {
      return `https://madhusewingmachines.com/uploads/${image.url}`;
    }
    return 'https://via.placeholder.com/150';
  };

  // Normalization helpers to mirror web mapping leniency
  const normalize = (val) =>
    (val || "")
      .toString()
      .trim()
      .toLowerCase()
      .replace(/&/g, 'and')
      .replace(/[^a-z0-9]+/g, ' ') // collapse non-alphanumerics
      .replace(/\s+/g, ' ')       // single spaces
      .trim();

  const matchesCategory = (product, cat) => {
    const pType = normalize(product?.type);
    const pCat = normalize(product?.category || product?.Category);
    const target = normalize(cat);
    if (!target) return true;
    // Accept exact or substring matches to mirror web
    return (
      (pType && (pType === target || pType.includes(target) || target.includes(pType))) ||
      (pCat && (pCat === target || pCat.includes(target) || target.includes(pCat)))
    );
  };

  const handleFilterChange = (filterId, value) => {
    setSelectedFilters((prevFilters) => {
      const currentValues = prevFilters[filterId] || [];
      // Category behaves as single-select like web
      if (filterId === 'category') {
        return {
          ...prevFilters,
          category: currentValues.includes(value) ? [] : [value],
        };
      }
      // Brand and Price are multi-select
      if (currentValues.includes(value)) {
        return { ...prevFilters, [filterId]: currentValues.filter((v) => v !== value) };
      }
      return { ...prevFilters, [filterId]: [...currentValues, value] };
    });
    // Close modal on category selection (web-like)
    if (filterId === 'category') setFilterVisible(false);
  };

  const clearFilters = () => {
    setSelectedFilters({
      category: [],
      brand: [],
      price: [],
    });
  };

  const filteredProducts = products.filter((product) => {
    // First apply category from route (single-select like web)
    if (routeCategoryFilter) {
      if (!matchesCategory(product, routeCategoryFilter)) return false;
    }
    // Then apply selected category from modal
    if (Array.isArray(selectedFilters.category) && selectedFilters.category.length > 0) {
      const selected = selectedFilters.category[0];
      if (!matchesCategory(product, selected)) return false;
    }
    // Then apply brand passed via route (acts like preselected filter)
    if (routeBrandFilter) {
      const prodBrand = normalize(product?.brand);
      const targetBrand = normalize(routeBrandFilter);
      if (!(prodBrand && (prodBrand === targetBrand || prodBrand.includes(targetBrand) || targetBrand.includes(prodBrand)))) return false;
    }
    return Object.entries(selectedFilters).every(([filterType, selectedValues]) => {
      if (!selectedValues || selectedValues.length === 0) return true;
      switch (filterType) {
        case "category":
          // already handled above
          return true;
        case "brand":
          return selectedValues.some((b) => {
            const pb = normalize(product?.brand);
            const tb = normalize(b);
            return pb && (pb === tb || pb.includes(tb) || tb.includes(pb));
          });
        case "price":
          const price = product.price;
          return selectedValues.some((range) => {
            switch (range) {
              case "under-20000":
                return price < 20000;
              case "20000-40000":
                return price >= 20000 && price < 40000;
              case "40000-60000":
                return price >= 40000 && price < 60000;
              case "60000-100000":
                return price >= 60000 && price < 100000;
              case "100000-150000":
                return price >= 100000 && price < 150000;
              case "150000-200000":
                return price >= 150000 && price < 200000;
              case "over-200000":
                return price >= 200000;
              default:
                return true;
            }
          });
        default:
          return true;
      }
    });
  });

  const handleAddToCart = (product) => {
    if (!product || !product._id) {
      Toast.show({
        type: "error",
        text1: "Error",
        text2: "Invalid product. Please try again.",
        visibilityTime: 2000,
        autoHide: true,
        topOffset: 50
      });
      return;
    }

    const cartProduct = {
      _id: product._id,
      name: product.name || 'Product',
      price: product.price || 0,
      images: product.images || [],
      quantity: 1,
      features: product.features || [],
      type: product.type || '',
      brand: product.brand || ''
    };

    addToCart(cartProduct);
    Toast.show({
      type: "success",
      text1: "Added to Cart",
      text2: `${product.name || 'Product'} has been added to your cart.`,
      visibilityTime: 2000,
      autoHide: true,
      topOffset: 50
    });
  };

  const handleAddToWishlist = (product) => {
    if (!product || !product._id) {
      Toast.show({
        type: "error",
        text1: "Error",
        text2: "Invalid product. Please try again.",
        visibilityTime: 2000,
        autoHide: true,
        topOffset: 50
      });
      return;
    }

    if (isInWishlist(product._id)) {
      removeFromWishlist(product._id);
      Toast.show({
        type: "error",
        text1: "Removed from Wishlist",
        text2: `${product.name || 'Product'} has been removed from your wishlist.`,
        visibilityTime: 2000,
        autoHide: true,
        topOffset: 50
      });
    } else {
      addToWishlist(product);
      Toast.show({
        type: "success",
        text1: "Added to Wishlist",
        text2: `${product.name || 'Product'} has been added to your wishlist.`,
        visibilityTime: 2000,
        autoHide: true,
        topOffset: 50
      });
    }
  };

  const handleImagePress = (product) => {
    if (!product || !product._id) {
      Toast.show({
        type: "error",
        text1: "Error",
        text2: "Invalid product. Please try again.",
        visibilityTime: 2000,
        autoHide: true,
        topOffset: 50
      });
      return;
    }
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
          source={{ uri: getImageUrl(Array.isArray(item?.images) && item.images.length > 0 ? item.images[0] : null) }}
          style={styles.image}
          resizeMode="contain"
          onError={() => console.log('Image load failed')}
        />
      </TouchableOpacity>
      <Text style={styles.name}>{item.name || 'Product'}</Text>
      <Text style={styles.type}>{item.type || ''}</Text>
      <View style={styles.priceContainer}>
        <Icon name="pricetag" size={16} color="#26A0D1" />
        <Text style={styles.price}>₹{item.price && typeof item.price === 'number' ? item.price.toLocaleString() : 'N/A'}</Text>
      </View>
      <View style={styles.featuresContainer}>
        {Array.isArray(item?.features) && item.features.length > 0 ? (
          item.features.map((feature, index) => (
            <Text key={index} style={styles.feature}>
              • {feature}
            </Text>
          ))
        ) : (
          <Text style={styles.feature}>No features listed</Text>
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
      <Navbar />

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
            <FlatList
              data={filters}
              keyExtractor={(f) => f.id}
              style={{ maxHeight: 380 }}
              renderItem={({ item: filter }) => (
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
              )}
            />
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setFilterVisible(false)}
            >
              <Text style={styles.closeText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Toast />
      <BottomBar />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 0,
    backgroundColor: "#EFFBFF",
    marginTop: 0,
  },
  navbar1: {
    marginBottom: 10,
  },
  productList: {
    paddingHorizontal: 5,
    paddingBottom: 100,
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
    backgroundColor: "transparent",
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
    bottom: 100,
    right: 20,
    backgroundColor: "#26A0D1",
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
    zIndex: 10,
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