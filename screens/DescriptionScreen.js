import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Dimensions,
  Animated,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useCheckout } from '../context/CheckoutContext';
import Swiper from 'react-native-swiper';
import Navbar from '../components/Navbar';
import axios from 'axios'; // Import axios for API calls

const { width, height } = Dimensions.get('window');

const ProductScreen = () => {
  const navigation = useNavigation();
  const [index, setIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isInWishlist, setIsInWishlist] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const toastOpacity = useRef(new Animated.Value(0)).current;

  const { addToCart } = useCart();
  const { wishlist, toggleWishlist } = useWishlist();
  const { setCheckout } = useCheckout();

  const [routes] = useState([
    { key: 'description', title: 'Description' },
    { key: 'specifications', title: 'Specifications' },
    { key: 'reviews', title: 'Reviews' },
  ]);

  const [product, setProduct] = useState(null); // State to store product data
  const [loading, setLoading] = useState(true); // State to manage loading state
  const [error, setError] = useState(''); // State to manage errors

  // Fetch product data from the API
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get('https://madhu-backend.onrender.com/api/products');
        setProduct(response.data.products[0]); // Assuming the API returns an array of products
        setLoading(false);
      } catch (error) {
        console.error('Error fetching product:', error);
        setError('Failed to load product details.');
        setLoading(false);
      }
    };

    fetchProduct();
  }, []);

  // Check if the product is in the wishlist
  useEffect(() => {
    if (product) {
      const productInWishlist = wishlist.some((item) => item.id === product.id);
      setIsInWishlist(productInWishlist);
    }
  }, [wishlist, product]);

  // Show Custom Toast Message
  const showToast = (message) => {
    setToastMessage(message);
    setToastVisible(true);
    Animated.timing(toastOpacity, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start(() => {
      setTimeout(() => {
        hideToast();
      }, 2000); // Hide toast after 2 seconds
    });
  };

  // Hide Custom Toast Message
  const hideToast = () => {
    Animated.timing(toastOpacity, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start(() => {
      setToastVisible(false);
    });
  };

  // Handle Add to Cart
  const handleAddToCart = () => {
    if (product) {
      addToCart({ ...product, quantity });
      showToast('✅ Added to Cart!');
    }
  };

  // Handle Add/Remove from Wishlist
  const handleWishlist = () => {
    if (product) {
      toggleWishlist(product);
      if (isInWishlist) {
        showToast('❤️ Removed from Wishlist!');
      } else {
        showToast('❤️ Added to Wishlist!');
      }
    }
  };

  // Handle Buy Now
  const handleBuyNow = () => {
    if (product) {
      setCheckout({ ...product, quantity });
      navigation.navigate('CheckoutScreen');
    }
  };

  // Render Scene Based on Selected Tab
 // Replace your current renderScene function with this:

const renderScene = () => {
  if (!product) return null;

  switch (routes[index].key) {
    case 'description':
      return (
        <View style={styles.sceneContainer}>
          <Text style={styles.sceneText}>{product.description}</Text>
          <Text style={styles.sectionTitle}>Key Features</Text>
          {product.features?.map((feature, index) => (
            <View key={index} style={styles.featureItem}>
              <Icon name="check-circle" size={16} color="#4CAF50" />
              <Text style={styles.featureText}>{feature}</Text>
            </View>
          ))}
        </View>
      );
    case 'specifications':
      return (
        <View style={styles.sceneContainer}>
          <Text style={styles.sectionTitle}>Technical Specifications</Text>
          {product.specification && Object.entries(product.specification).map(([key, value]) => (
            <View key={key} style={styles.specRow}>
              <Text style={styles.specLabel}>
                {key.split(/(?=[A-Z])/).join(' ')}:
              </Text>
              <Text style={styles.specValue}>{value}</Text>
            </View>
          ))}
        </View>
      );
    case 'reviews':
      return (
        <View style={styles.sceneContainer}>
          <View style={styles.ratingSummary}>
            <View style={styles.ratingOverall}>
              <Text style={styles.ratingNumber}>4.5</Text>
              <View style={styles.stars}>
                {[...Array(5)].map((_, i) => (
                  <Icon 
                    key={i} 
                    name={i < 4 ? 'star' : 'star-half'} 
                    size={20} 
                    color="#FFD700" 
                  />
                ))}
              </View>
              <Text style={styles.reviewCount}>{product.reviews?.length || 0} reviews</Text>
            </View>
          </View>
          
          {product.reviews?.length > 0 ? (
            product.reviews.map((review, index) => (
              <View key={index} style={styles.reviewCard}>
                <Text style={styles.reviewerName}>{review.name}</Text>
                <View style={styles.reviewRating}>
                  {[...Array(5)].map((_, i) => (
                    <Icon 
                      key={i} 
                      name={i < review.rating ? 'star' : 'star-o'} 
                      size={16} 
                      color="#FFD700" 
                    />
                  ))}
                </View>
                <Text style={styles.reviewText}>{review.reviewText}</Text>
              </View>
            ))
          ) : (
            <Text style={styles.noReviewsText}>No reviews yet</Text>
          )}
        </View>
      );
    default:
      return null;
  }
};

  if (loading) {
    return (
      <View style={styles.container}>
        <Text>Loading product details...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.container}>
        <Text>{error}</Text>
      </View>
    );
  }

  if (!product) {
    return (
      <View style={styles.container}>
        <Text>Product not found.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Navbar */}
      <Navbar style={styles.navbar1} />

      {/* Scrollable Content */}
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* Custom Toast Message */}
        {toastVisible && (
          <Animated.View style={[styles.toastContainer, { opacity: toastOpacity }]}>
            <Text style={styles.toastText}>{toastMessage}</Text>
          </Animated.View>
        )}

        {/* Image Carousel */}
        <Swiper
          style={styles.carousel}
          showsButtons={false}
          dotStyle={styles.carouselDot}
          activeDotStyle={styles.carouselActiveDot}
        >
          {product.images.map((img, i) => (
            <Image
              key={i}
              source={{ uri: `https://madhu-backend.onrender.com/uploads/${img.url}` }}
              style={styles.carouselImage}
            />
          ))}
        </Swiper>


        {/* Product Info */}
        <View style={styles.productInfo}>
          <Text style={styles.productName}>{product.name}</Text>
          <Text style={styles.rating}>★★★★☆ 4.5 (100 reviews)</Text>
          <Text style={styles.price}>
            ₹{product.price}{' '}
            <Text style={styles.discountedPrice}>₹{product.originalPrice}</Text>{' '}
            <Text style={styles.discount}>({product.discount}% OFF)</Text>
          </Text>
          <Text style={styles.delivery}>✓ Free Delivery | 3-5 Business Days</Text>
          <Text style={styles.warranty}>✓ 2 Years Manufacturer Warranty</Text>
        </View>

        {/* Quantity Selector */}
        <View style={styles.quantityContainer}>
          <Text style={styles.quantityLabel}>Quantity:</Text>
          <TouchableOpacity
            style={styles.quantityButton}
            onPress={() => setQuantity((prev) => (prev > 1 ? prev - 1 : 1))}
          >
            <Icon name="remove" size={20} color="black" />
          </TouchableOpacity>
          <Text style={styles.quantityValue}>{quantity}</Text>
          <TouchableOpacity
            style={styles.quantityButton}
            onPress={() => setQuantity((prev) => prev + 1)}
          >
            <Icon name="add" size={20} color="black" />
          </TouchableOpacity>
        </View>

        {/* Buttons */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={[styles.button, styles.addToCartButton]}
            onPress={handleAddToCart}
          >
            <Text style={styles.buttonText}>Add to Cart</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.button, styles.buyNowButton]}
            onPress={handleBuyNow}
          >
            <Text style={styles.buttonText}>Buy Now</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.wishlistButton}
            onPress={handleWishlist}
          >
            <Icon
              name={isInWishlist ? 'favorite' : 'favorite-border'}
              size={28}
              color="#FF5C5C"
            />
          </TouchableOpacity>
        </View>

        {/* Custom Tab Bar */}
        <View style={styles.tabBar}>
          {routes.map((route, i) => (
            <TouchableOpacity
              key={route.key}
              onPress={() => setIndex(i)}
              style={[styles.tabItem, i === index && styles.activeTab]}
            >
              <Text style={[styles.tabText, i === index && styles.activeTabText]}>
                {route.title}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Tab Content */}
        <View style={styles.tabContent}>{renderScene()}</View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EFFBFF",
  },
  scrollContainer: {
    flexGrow: 1,
    paddingBottom: 20,
  },  
   
    sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
    color: '#333',
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  featureText: {
    marginLeft: 8,
    fontSize: 14,
    color: '#333',
  },
  specRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  specLabel: {
    fontSize: 14,
    color: '#666',
    textTransform: 'capitalize',
  },
  specValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
  ratingSummary: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  ratingOverall: {
    alignItems: 'center',
    marginRight: 20,
  },
  ratingNumber: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
  },
  stars: {
    flexDirection: 'row',
    marginVertical: 5,
  },
  reviewCount: {
    fontSize: 14,
    color: '#666',
  },
  reviewCard: {
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    padding: 15,
    marginBottom: 15,
  },
  reviewerName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  reviewRating: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  reviewText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#333',
  },
  noReviewsText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginTop: 20,
  },

  toastContainer: {
    position: 'absolute',
    top: 40,
    left: 20,
    right: 20,
    backgroundColor: '#333',
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
    zIndex: 999,
  },
  toastText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  carousel: {
    height: height * 0.4,
  },
  carouselImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  carouselDot: {
    backgroundColor: 'rgba(0,0,0,0.3)',
    width: 8,
    height: 8,
    borderRadius: 4,
    margin: 3,
  },
  carouselActiveDot: {
    backgroundColor: '#007BFF',
    width: 8,
    height: 8,
    borderRadius: 4,
    margin: 3,
  },
  productInfo: {
    padding: 15,
    backgroundColor: '#fff',
    margin: 10,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  productName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  rating: {
    fontSize: 16,
    color: '#FFA500',
    marginTop: 5,
  },
  price: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#000',
    marginTop: 10,
  },
  discountedPrice: {
    textDecorationLine: 'line-through',
    color: 'gray',
  },
  discount: {
    color: 'green',
  },
  delivery: {
    fontSize: 14,
    color: 'green',
    marginTop: 5,
  },
  warranty: {
    fontSize: 14,
    color: 'gray',
    marginTop: 5,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    marginTop: 10,
  },
  quantityLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  quantityButton: {
    padding: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 5,
    marginHorizontal: 10,
  },
  quantityValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  buttonContainer: {
    flexDirection: 'row',
    padding: 15,
    justifyContent: 'space-between',
    marginTop: 10,
  },
  button: {
    flex: 1,
    padding: 15,
    borderRadius: 5,
    marginRight: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addToCartButton: {
    backgroundColor: '#23a2d7',
  },
  buyNowButton: {
    backgroundColor: '#4CAF50',
  },
  wishlistButton: {
    padding: 15,
    backgroundColor: '#fff',
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  tabBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#fff',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  tabItem: {
    padding: 10,
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: '#007BFF',
  },
  tabText: {
    color: '#000',
    fontSize: 16,
    fontWeight: 'bold',
  },
  activeTabText: {
    color: '#007BFF',
  },
  sceneContainer: {
    padding: 15,
  },
  sceneText: {
    fontSize: 14,
    color: '#333',
    lineHeight: 22,  
  },
});

export default ProductScreen;