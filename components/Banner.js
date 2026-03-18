import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  ImageBackground,
  StyleSheet,
  Dimensions,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useCheckout } from "../context/CheckoutContext";

const { width } = Dimensions.get("window");

const API_URL = "https://madhusewingmachines.com/api/banner"; 

const SingleImageComponent = () => {
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollViewRef = useRef(null);
  const navigation = useNavigation();
  const { setCheckout } = useCheckout();

  useEffect(() => {
    const fetchBanners = async () => {
      try {
        const response = await fetch(API_URL);
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();
        console.log('Banners fetched:', data);
        
        // Handle both single banner and array of banners
        const bannersData = Array.isArray(data) ? data : [data];
        
        // Filter only active banners
        const activeBanners = bannersData.filter(banner => banner.isActive !== false);
        console.log('Active banners:', activeBanners.length);
        
        setBanners(activeBanners);
      } catch (error) {
        console.error("Error fetching banners:", error);
        setError("Failed to load banners.");
      } finally {
        setLoading(false);
      }
    };

    fetchBanners();
  }, []);

  // Auto-scroll banners every 3 seconds
  useEffect(() => {
    if (banners.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => {
        const nextIndex = (prevIndex + 1) % banners.length;
        scrollViewRef.current?.scrollTo({
          x: nextIndex * width,
          animated: true,
        });
        return nextIndex;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [banners.length]);

  const handleScroll = (event) => {
    const scrollPosition = event.nativeEvent.contentOffset.x;
    const index = Math.round(scrollPosition / width);
    setCurrentIndex(index);
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#25A1D5" />
        <Text style={styles.loadingText}>Loading banners...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>{String(error)}</Text>
      </View>
    );
  }

  if (banners.length === 0) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>No banners available</Text>
      </View>
    );
  }

  return (
    <View>
      <ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      >
        {banners.map((banner, index) => (
          <View key={banner._id || index} style={styles.container}>
            <ImageBackground
              source={{ uri: `https://madhusewingmachines.com/uploads/${banner.image}` }}
              style={styles.imageBackground}
              resizeMode="cover"
              onError={() => console.log('Banner image failed to load:', banner.image)}
            >
              <View style={styles.overlay} />
              <View style={styles.cardWrapper}>
                <View style={styles.simpleCard}>
                  <Text style={[styles.titleText, { color: banner.textColor || '#000' }]}>
                    {banner.title || 'Welcome'}
                  </Text>

                  {banner.description && (
                    <Text style={[styles.descriptionText, { color: banner.textColor || '#000' }]}>
                      {banner.description}
                    </Text>
                  )}

                  <TouchableOpacity
                    style={styles.button}
                    onPress={() => {
                      if (banner.product) {
                        setCheckout(banner.product);
                      }
                      navigation.navigate("ProductPage");
                    }}
                  >
                    <Text style={styles.buttonText}>Buy Now</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </ImageBackground>
          </View>
        ))}
      </ScrollView>

      {/* Pagination Dots */}
      {banners.length > 1 && (
        <View style={styles.pagination}>
          {banners.map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                currentIndex === index && styles.activeDot,
              ]}
            />
          ))}
        </View>
      )}
    </View>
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
  loadingContainer: {
    height: 200,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f0f0f0",
  },
  loadingText: {
    marginTop: 10,
    fontSize: 14,
    color: "#25A1D5",
  },
  errorContainer: {
    height: 200,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f0f0f0",
  },
  errorText: {
    fontSize: 14,
    color: "red",
    textAlign: "center",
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
  pagination: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
    marginBottom: 10,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#ccc",
    marginHorizontal: 4,
  },
  activeDot: {
    backgroundColor: "#25A1D5",
    width: 10,
    height: 10,
    borderRadius: 5,
  },
});

export default SingleImageComponent;
