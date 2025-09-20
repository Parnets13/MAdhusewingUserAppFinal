import React, { useRef, useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Animated,
  Platform,
  ActivityIndicator,
  Alert,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import LinearGradient from "react-native-linear-gradient";
import axios from "axios";

const API_URL = "https://madhu-backend.onrender.com/api/categories/getcategory"; // Replace with your backend API URL

const ShopByCategory = () => {
  const navigation = useNavigation();
  const scrollX = useRef(new Animated.Value(0)).current;
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch categories from the backend API
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        console.log("Fetching categories from:", API_URL);
        const response = await axios.get(API_URL);
        setCategories(response.data);
      } catch (error) {
        console.error("Error fetching categories:", error);
        setError(error.message);
        Alert.alert("Error", "Failed to load categories. Please check your network connection.");
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#269fd1" />
        <Text style={styles.loadingText}>Loading categories...</Text>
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
      <Text style={styles.heading}>📦 Shop by Category 📦</Text>
      <Animated.FlatList
        data={categories}
        horizontal
        keyExtractor={(item, index) => index.toString()}
        contentContainerStyle={styles.container}
        showsHorizontalScrollIndicator={false}
        pagingEnabled={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: true }
        )}
        scrollEventThrottle={16}
        renderItem={({ item }) => {
          return (
            <View style={styles.cardContainer}>
              <TouchableOpacity
                style={styles.card}
                onPress={() => navigation.navigate("ProductPage")}
                activeOpacity={0.9}
              >
                <LinearGradient colors={["#269fd1", "#269fd1"]} style={styles.gradientBorder}>
                 <Image 
  source={{ uri: `https://madhu-backend.onrender.com/uploads/${item.categoryimg?.trim()}` }}
  style={styles.image}
/>

                  <View style={styles.titleContainer}>
                    <Text style={styles.cardTitle}>{item.name}</Text>
                  </View>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          );
        }}
      />
    </View>
  );
};

const { width } = Dimensions.get("window");
const CARD_WIDTH = width * 0.42;
const CARD_HEIGHT = 185;

const styles = StyleSheet.create({
  pageStyle: {
    flex: 1,
    backgroundColor: "#EFFBFF",
    paddingVertical: 10,
    alignItems: "center",
  },
  heading: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 25,
    textAlign: "center",
    marginTop: 22,
  },
  container: {
    paddingHorizontal: 10,
    paddingBottom: 10,
  },
  cardContainer: {
    marginHorizontal: 8,
    borderRadius: 16,
    backgroundColor: "#fff",
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 6,
      },
      android: {
        // elevation: 12,
      },
    }),
  },
  card: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    borderRadius: 16,
    overflow: "hidden",
  },
  gradientBorder: {
    width: "100%",
    height: "100%",
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "flex-start",
  },
  image: {
    width: "100%",
    height: 150,
    resizeMode: "cover",
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  titleContainer: {
    paddingHorizontal: 5,
    alignItems: "center",
  },
  cardTitle: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 4,
    marginBottom: 5,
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

export default ShopByCategory;