import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Dimensions,
  ActivityIndicator,
  Alert,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import LinearGradient from "react-native-linear-gradient";
import axios from "axios";

const BASE_URL = "https://madhusewingmachines.com/api/brands";
const IMAGE_BASE_URL = "https://madhusewingmachines.com/uploads/";

const ShopByBrands = () => {
  const navigation = useNavigation();
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBrands = async () => {
      try {
        console.log("Fetching brands from:", BASE_URL);
        const response = await axios.get(BASE_URL); 
        console.log(response.data.brands);
        setBrands(response.data.brands); 
        setLoading(false);
      } catch (error) {
        console.error("Error fetching brands:", error);
        setError("Failed to load brands.");
        Alert.alert("Error", "Failed to load brands. Please check your network connection.");
        setLoading(false);
      }
    };

    fetchBrands();
  }, []);

  const handleBrandClick = (brandName) => {
    navigation.navigate("ProductPage", { brandFilter: String(brandName).trim() });
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#269fd1" />
        <Text style={styles.loadingText}>Loading brands...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Error: {error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.pageStyle}>
      <View style={styles.headingContainer}>
        <Text style={styles.heading}>🛍️ Choose by Brand 🛍️</Text>
        <View style={styles.underline} />
      </View>
      <FlatList
        data={brands}
        keyExtractor={(item, index) => index.toString()}
        contentContainerStyle={styles.container}
        scrollEnabled={false}
        nestedScrollEnabled={true}
     renderItem={({ item }) => (
  <TouchableOpacity style={styles.card} onPress={() => handleBrandClick(item?.name)}>
    <LinearGradient colors={["#FADBD8", "#F1948A"]} style={styles.gradient}>
      <View style={styles.logoContainer}>
             <Image
  source={{ uri: `${IMAGE_BASE_URL}${item.logo}` }}
  style={styles.logo}
  onError={(e) => {
    console.log("Image load error:", e.nativeEvent.error);
  }}
/>
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.brandName}>{item.name}</Text>
        <Text style={styles.deliveryText}>🚚 Deliver in 24 hours</Text>
      </View>
    </LinearGradient>
  </TouchableOpacity>
)}

      />
    </View>
  );
};

const { width } = Dimensions.get("window");
const CARD_WIDTH = width * 0.9;
const CARD_HEIGHT = 110;

const styles = StyleSheet.create({
  pageStyle: {
    flex: 1,
    backgroundColor: "#EFFBFF",
    alignItems: "center",
    paddingTop: 10,
  },
  headingContainer: {
    alignItems: "center",
    marginBottom: 20,
    marginTop: 20,
  },
  heading: {
    fontSize: 24,
    fontWeight: "800",
    textAlign: "center",
    letterSpacing: 0.5,
    color: "#000",
  },
  underline: {
    width: 120,
    height: 4,
    backgroundColor: "#000",
    marginTop: 10,
    borderRadius: 4,
  },
  container: {
    alignItems: "center",
    paddingBottom: 10,
  },
  card: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    borderRadius: 12,
    overflow: "hidden",
    marginVertical: 8,
    elevation: 5,
    backgroundColor: "#fff",
  },
  gradient: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    borderRadius: 12,
  },
  logoContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#EFFBFF",
    justifyContent: "center",
    alignItems: "center",
  },
  logo: {
    width: 50,
    height: 50,
    resizeMode: "contain",
    borderRadius: 25,
  },
  textContainer: {
    marginLeft: 15,
  },
  brandName: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#000",
  },
  deliveryText: {
    fontSize: 13,
    color: "#333",
    marginTop: 4,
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
    color: "#269fd1",
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#EFFBFF",
  },
  errorText: {
    fontSize: 16,
    color: "red",
  },
});

export default ShopByBrands;
