import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import axios from "axios";

const API_URL = "https://madhu-backend.onrender.com/api/Sales"; // Replace with your backend API URL

const Sales = () => {
  const [bannerImage, setBannerImage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch the sales banner from the backend
  useEffect(() => {
    const fetchBanner = async () => {
      try {
        const response = await axios.get(API_URL);
        console.log("Sales image URL from API:", response.data.imageUrl);
        const imageUrl = response.data.imageUrl;

        if (imageUrl) {
          const fullImageUrl = imageUrl.startsWith('http')
            ? imageUrl
            : `https://madhu-backend.onrender.com${imageUrl}`;
          setBannerImage(fullImageUrl);
        } else {
          setError("No image URL provided in response.");
        }
      } catch (error) {
        console.error("Error fetching sales banner:", error);
        setError("Failed to load sales banner.");
      } finally {
        setLoading(false);
      }
    };

    fetchBanner();
  }, []);
  

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#269fd1" />
        <Text style={styles.loadingText}>Loading sales banner...</Text>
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
    <View style={styles.container}>
      {/* Section Heading */}
      <Text style={styles.heading}>🔥 Exclusive Sales 🔥</Text>
      <Text style={styles.subHeading}>Grab the best deals before they're gone!</Text>

      {/* Display Single Banner Image */}
      {bannerImage && (
        <Image source={{ uri: bannerImage }} style={styles.bannerImage} />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EFFBFF",
    alignItems: "center",
    paddingTop: 20,
  },
  heading: {
    fontSize: 28,
    fontWeight: "bold",
    color: "black",
    marginBottom: 10,
  },
  subHeading: {
    fontSize: 16,
    color: "#666",
    marginBottom: 20,
    textAlign: "center",
  },
  bannerImage: {
    width: "90%",
    height: 200,
    resizeMode: "contain",
    borderRadius: 12,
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

export default Sales;
