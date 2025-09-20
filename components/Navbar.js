import React, { useState, useEffect } from "react";
import {
  View,
  TextInput,
  Image,
  StyleSheet,
  TouchableOpacity,
  Text,
  FlatList,
  ActivityIndicator,
  Dimensions,
} from "react-native";
import Icon from "react-native-vector-icons/FontAwesome";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import { useNavigation } from "@react-navigation/native";
// import { useCart } from "../context/CartContext";
// import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

const { width } = Dimensions.get("window");

const Navbar = () => {
  const navigation = useNavigation();
  // const { cart } = useCart(); 
  const { cart } = useCart();

  const { wishlist } = useWishlist();
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (searchText.length > 0) {
      const fetchData = async () => {
        setLoading(true);
        try {
          const response = await fetch(
            `
https://madhu-backend.onrender.com/api/products?query=${searchText}`
          );
          const data = await response.json();
          setSearchResults(data.products || []);
        } catch (error) {
          console.error("Error fetching search results:", error);
        } finally {
          setLoading(false);
        }
      };

      const debounceTimer = setTimeout(fetchData, 300);
      return () => clearTimeout(debounceTimer);
    } else {
      setSearchResults([]);
    }
  }, [searchText]);

  const handleProductPress = (productId) => {
    navigation.navigate("DescriptionScreen", { productId });
    setIsSearchExpanded(false);
    setSearchText("");
  };

  const renderSearchResultItem = ({ item }) => (
    <TouchableOpacity
      style={styles.resultItem}
      onPress={() => handleProductPress(item._id)}
    >
      <Image
        source={{ uri: item.images?.[0] || "https://via.placeholder.com/50" }}
        style={styles.productImage}
      />
      <View style={styles.productInfo}>
        <Text style={styles.productName} numberOfLines={1}>{item.name}</Text>
        <Text style={styles.productDetails} numberOfLines={1}>
          {item.brand} - {item.type}
        </Text>
      </View>
      <Text style={styles.productPrice}>₹{item.price}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.navbarContainer}>
      <View style={styles.topNavbar}>
        <Image
          source={require("../assets/Images/msmlogo.png")}
          style={styles.logo}
        />

        {/* Search Bar Toggle */}
        <TouchableOpacity
          style={styles.searchIcon}
          onPress={() => setIsSearchExpanded(!isSearchExpanded)}
        >
          <Icon name="search" size={20} color="#009FE3" />
        </TouchableOpacity>

        <View style={styles.iconContainer}>
          <TouchableOpacity
            onPress={() => navigation.navigate("WishlistScreen")}
            style={styles.iconWrapper}
          >
            <MaterialIcons name="favorite-border" size={24} color="#009FE3" />
            {wishlist.length > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{wishlist.length}</Text>
              </View>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigation.navigate("CartScreen")}
            style={styles.iconWrapper}
          >
            <MaterialIcons name="shopping-cart" size={24} color="#009FE3" />
            {cart.length > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{cart.length}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
      </View>

      {/* Expanded Search Bar */}
      {isSearchExpanded && (
        <View style={styles.searchBarContainer}>
          <TextInput
            style={styles.searchBar}
            placeholder="Search for products..."
            placeholderTextColor="#777"
            value={searchText}
            onChangeText={setSearchText}
            autoFocus={true}
          />
          <TouchableOpacity
            onPress={() => {
              setIsSearchExpanded(false);
              setSearchText("");
            }}
            style={styles.closeButton}
          >
            <Text style={styles.closeText}>✖</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Search Results Dropdown */}
      {isSearchExpanded && (searchResults.length > 0 || loading) && (
        <View style={styles.searchResultsContainer}>
          {loading ? (
            <ActivityIndicator size="small" color="#009FE3" style={styles.loadingIndicator} />
          ) : (
            <FlatList
              data={searchResults}
              keyExtractor={(item) => item._id}
              renderItem={renderSearchResultItem}
              keyboardShouldPersistTaps="handled"
              style={styles.resultsList}
            />
          )}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  navbarContainer: {
    backgroundColor: "#fff",
    elevation: 5,
    zIndex: 1000,
  },
  topNavbar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 15,
    height: 60,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
  },
  logo: {
    width: 90,
    height: 50,
    resizeMode: "contain",
  },
  searchIcon: {
    flex: 1,
    alignItems: "flex-end",
    justifyContent: "center",
    paddingRight: 15,
  },
  iconContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconWrapper: {
    position: "relative",
    marginLeft: 15,
    height: 40,
    justifyContent: "center",
  },
  badge: {
    position: "absolute",
    top: -5,
    right: -10,
    backgroundColor: "red",
    width: 18,
    height: 18,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
  },
  badgeText: {
    color: "white",
    fontSize: 10,
    fontWeight: "bold",
  },
  searchBarContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f8f8f8",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
  },
  searchBar: {
    flex: 1,
    fontSize: 16,
    padding: 10,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 25,
    marginRight: 10,
    paddingHorizontal: 15,
  },
  closeButton: {
    padding: 5,
  },
  closeText: {
    color: "#009FE3",
    fontSize: 18,
    fontWeight: "bold",
  },
  searchResultsContainer: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ddd",
    maxHeight: 300,
    position: "absolute",
    top: 130,
    left: 0,
    right: 0,
    zIndex: 1001,
    elevation: 5,
  },
  loadingIndicator: {
    padding: 15,
  },
  resultsList: {
    paddingHorizontal: 15,
  },
  resultItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  productImage: {
    width: 50,
    height: 50,
    borderRadius: 5,
    marginRight: 12,
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: 16,
    fontWeight: "500",
    color: "#333",
  },
  productPrice: {
    fontSize: 16,
    fontWeight: "500",
    color: "#009FE3",
  },
});

export default Navbar;
