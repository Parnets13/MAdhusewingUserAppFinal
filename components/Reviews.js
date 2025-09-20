import React, { useEffect, useState } from "react";
import { View, Text, Image, StyleSheet, ActivityIndicator, Dimensions } from "react-native";
import axios from "axios";
import Swiper from "react-native-swiper";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";

const { width } = Dimensions.get("window");

const Testimonials = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const response = await axios.get("https://madhu-backend.onrender.com/api/reviews"); // Update with your actual API URL
        setTestimonials(response.data);
      } catch (error) {
        console.error("Error fetching testimonials:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTestimonials();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>What Our Customers Say</Text>

      {loading ? (
        <ActivityIndicator size="large" color="#64C3F9" />
      ) : testimonials.length > 0 ? (
        <View style={styles.swiperContainer}>
          <Swiper
            loop
            autoplay
            autoplayTimeout={4}
            showsPagination
            dotStyle={styles.dot}
            activeDotStyle={styles.activeDot}
            containerStyle={{ flex: 1 }}
          >
            {testimonials.map((testimonial) => (
              <View key={testimonial._id} style={styles.card}>
                {/* User Info */}
                <View style={styles.userContainer}>
                  <Image
                    source={{
                      uri: testimonial.image
                        ? `https://madhu-backend.onrender.com/uploads/${testimonial.image}`
                        : "https://via.placeholder.com/60",
                    }}
                    style={styles.image}
                  />
                  <View>
                    <Text style={styles.name}>{testimonial.name}</Text>
                    <Text style={styles.location}>{testimonial.location}</Text>
                  </View>
                </View>

                {/* Star Ratings */}
                <View style={styles.starContainer}>
                  {[...Array(Number(testimonial.rating) || 0)].map((_, index) => (
                    <MaterialIcons key={index} name="star" size={20} color="#FFD700" />
                  ))}
                </View>

                {/* Review Text */}
                <Text style={styles.review}>{testimonial.review}</Text>
              </View>
            ))}
          </Swiper>
        </View>
      ) : (
        <Text style={styles.noReviews}>No reviews available</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 30,
    alignItems: "center",
    backgroundColor: "#EFFBFF",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 15,
    color: "#333",
  },
  swiperContainer: {
    height: 320,
    width: width * 0.9,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
    alignItems: "center",
    justifyContent: "center",
    width: "98%",
    height: 280,
    alignSelf: "center",
  },
  userContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  image: {
    width: 65,
    height: 65,
    borderRadius: 50,
    marginRight: 12,
    borderWidth: 2,
    borderColor: "#64C3F9",
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  location: {
    fontSize: 14,
    color: "gray",
  },
  starContainer: {
    flexDirection: "row",
    marginVertical: 8,
  },
  review: {
    fontSize: 15,
    fontStyle: "italic",
    textAlign: "center",
    color: "#555",
    lineHeight: 22,
  },
  dot: {
    backgroundColor: "#BBBBBB",
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },
  activeDot: {
    backgroundColor: "#64C3F9",
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  noReviews: {
    fontSize: 16,
    color: "gray",
    textAlign: "center",
    marginTop: 20,
  },
});

export default Testimonials;
