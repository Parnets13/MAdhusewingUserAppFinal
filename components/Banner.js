import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ImageBackground,
  StyleSheet,
  Dimensions,
  ScrollView,
  TouchableOpacity,
  Alert,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useCheckout } from "../context/CheckoutContext";

const { width } = Dimensions.get("window");

const API_URL = "https://madhu-backend.onrender.com/api/banner"; 

const SingleImageComponent = () => {
  const [banner, setBanner] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigation = useNavigation();
  const { setCheckout } = useCheckout();

  useEffect(() => {
    const fetchBanner = async () => {
      try {
        const response = await fetch(API_URL);
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();
        setBanner(data);
      } catch (error) {
        console.error("Error fetching banner:", error);
        setError("Failed to load banner.");
        Alert.alert("Error", "Failed to load banner. Please check your network connection.");
      } finally {
        setLoading(false);
      }
    };

    fetchBanner();
  }, []);

  if (loading) {
    return <Text style={styles.loadingText}>Loading banner...</Text>;
  }

  if (error) {
    return <Text style={styles.errorText}>{error}</Text>;
  }

  return (
    <ScrollView horizontal pagingEnabled showsHorizontalScrollIndicator={false}>
      <View style={styles.container}>
        <ImageBackground
          source={{ uri: `https://madhu-backend.onrender.com/uploads/${banner.image}` }}
          style={styles.imageBackground}
          resizeMode="cover"
        >
          <View style={styles.overlay} />
          <View style={styles.cardWrapper}>
            <View style={styles.simpleCard}>
              <Text style={styles.titleText}>{banner.title}</Text>

              {banner.description && (
                <Text style={styles.descriptionText}>{banner.description}</Text>
              )}

              <TouchableOpacity
                style={styles.button}
                onPress={() => {
                  setCheckout(banner.product);
                  navigation.navigate("ProductPage");
                }}
              >
                <Text style={styles.buttonText}>Buy Now</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ImageBackground>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    width: width,
    height: 200,
  },
  imageBackground: {
    width: "100%",
    height: "100%",
  },
  // overlay: {
  //   ...StyleSheet.absoluteFillObject,
  //   backgroundColor: "rgba(255, 255, 255, 0.2)",
  // },
  cardWrapper: {
    position: "absolute",
    bottom: -76,
    left: 2,
  },
  simpleCard: {
    // backgroundColor: "#ffffff",
    padding: 20,
    borderRadius: 15,
    width: width * 0.6, 
    marginBottom: 75, 
    marginLeft:0,
    // shadowColor: "#000",
    // shadowOffset: { width: 0, height: 1},
    // shadowOpacity: 0.2,
    // shadowRadius: 5,
    // elevation: 5,
  },
  titleText: {
    fontSize: 13,
    fontWeight: "bold",
    color: "#000",
    marginBottom: 10,
    textAlign: "left",
  },
  descriptionText: {
    fontSize: 11,
    color: "#000",
    textAlign: "left",
    marginBottom: 15,
    lineHeight: 15,
    textAlign:"left"
  },
  button: {
    backgroundColor: "#25A1D5",
    paddingVertical: 3,
    paddingHorizontal: 12,
    borderRadius: 10,
    alignSelf: "flex-start",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 13,
  },
  loadingText: {
    textAlign: "center",
    marginTop: 20,
  },
  errorText: {
    textAlign: "center",
    marginTop: 20,
    color: "red",
  },
});

export default SingleImageComponent;
