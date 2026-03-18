import React, { useState, useEffect, useRef } from 'react';
import {
  View, Text, Image, TouchableOpacity, ScrollView,
  StyleSheet, Dimensions, Animated, ActivityIndicator,
  FlatList, TextInput, Alert, Linking,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import Swiper from 'react-native-swiper';
import Navbar from '../components/Navbar';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const { width, height } = Dimensions.get('window');
const BASE = 'https://madhusewingmachines.com';

const TABS = [
  { key: 'description', title: 'Description' },
  { key: 'specifications', title: 'Specifications' },
  { key: 'reviews', title: 'Reviews' },
  { key: 'demo', title: 'Demo Video' },
];

const ProductScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const product = route.params?.product;

  const [tabIndex, setTabIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isInWishlist, setIsInWishlist] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const toastOpacity = useRef(new Animated.Value(0)).current;

  // Reviews state
  const [reviews, setReviews] = useState([]);
  const [reviewsLoading, setReviewsLoading] = useState(false);
  const [reviewName, setReviewName] = useState('');
  const [reviewLocation, setReviewLocation] = useState('');
  const [reviewText, setReviewText] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [submitting, setSubmitting] = useState(false);

  const { addToCart } = useCart();
  const { wishlist, toggleWishlist } = useWishlist();

  useEffect(() => {
    if (product?._id) fetchReviews();
  }, [product]);

  useEffect(() => {
    if (product) setIsInWishlist(wishlist.some(i => i._id === product._id));
  }, [wishlist, product]);

  const fetchReviews = async () => {
    setReviewsLoading(true);
    try {
      const res = await axios.get(`${BASE}/api/product-reviews/product/${product._id}`);
      setReviews(res.data?.data || []);
    } catch (e) {
      setReviews([]);
    } finally {
      setReviewsLoading(false);
    }
  };

  const showToast = (msg) => {
    setToastMessage(msg);
    setToastVisible(true);
    Animated.timing(toastOpacity, { toValue: 1, duration: 300, useNativeDriver: true }).start(() => {
      setTimeout(() => {
        Animated.timing(toastOpacity, { toValue: 0, duration: 300, useNativeDriver: true }).start(() => setToastVisible(false));
      }, 2000);
    });
  };

  const handleAddToCart = () => { addToCart({ ...product, quantity }); showToast('✅ Added to Cart!'); };
  const handleWishlist = () => { toggleWishlist(product); showToast(isInWishlist ? '💔 Removed from Wishlist!' : '❤️ Added to Wishlist!'); };
  const handleBuyNow = () => {
    // Add to cart with selected quantity then go straight to checkout
    addToCart({ ...product, quantity });
    navigation.navigate('CheckoutScreen');
  };

  const handleSubmitReview = async () => {
    if (!reviewName || !reviewText) return Alert.alert('Error', 'Name and review are required');
    setSubmitting(true);
    try {
      const userId = await AsyncStorage.getItem('userId');
      await axios.post(`${BASE}/api/product-reviews`, {
        name: reviewName, location: reviewLocation, review: reviewText,
        rating: reviewRating, productId: product._id, userId,
      });
      setReviewName(''); setReviewLocation(''); setReviewText(''); setReviewRating(5);
      showToast('✅ Review submitted!');
      fetchReviews();
    } catch (e) {
      Alert.alert('Error', 'Failed to submit review');
    } finally {
      setSubmitting(false);
    }
  };

  const avgRating = reviews.length
    ? (reviews.reduce((s, r) => s + (r.rating || 0), 0) / reviews.length).toFixed(1)
    : '0.0';

  const renderTabContent = () => {
    switch (TABS[tabIndex].key) {
      case 'description':
        return (
          <View style={styles.scene}>
            <Text style={styles.sceneText}>{product.description}</Text>
            {product.features?.length > 0 && (
              <>
                <Text style={styles.sectionTitle}>Key Features</Text>
                {product.features.map((f, i) => (
                  <View key={i} style={styles.featureItem}>
                    <Icon name="check-circle" size={16} color="#4CAF50" />
                    <Text style={styles.featureText}>{f}</Text>
                  </View>
                ))}
              </>
            )}
          </View>
        );
      case 'specifications':
        return (
          <View style={styles.scene}>
            <Text style={styles.sectionTitle}>Technical Specifications</Text>
            {product.specification && Object.entries(product.specification).map(([k, v]) => (
              <View key={k} style={styles.specRow}>
                <Text style={styles.specLabel}>{k.split(/(?=[A-Z])/).join(' ')}</Text>
                <Text style={styles.specValue}>{v}</Text>
              </View>
            ))}
          </View>
        );
      case 'reviews':
        return (
          <View style={styles.scene}>
            {/* Rating summary */}
            <View style={styles.ratingSummary}>
              <Text style={styles.ratingNumber}>{avgRating}</Text>
              <View style={styles.starsRow}>
                {[1,2,3,4,5].map(i => (
                  <Icon key={i} name={i <= Math.round(parseFloat(avgRating)) ? 'star' : 'star-border'} size={20} color="#FFD700" />
                ))}
              </View>
              <Text style={styles.reviewCount}>{reviews.length} reviews</Text>
            </View>

            {/* Review list */}
            {reviewsLoading ? <ActivityIndicator color="#29ABE2" /> : reviews.length === 0 ? (
              <Text style={styles.noReviews}>No reviews yet. Be the first!</Text>
            ) : reviews.map((r, i) => (
              <View key={i} style={styles.reviewCard}>
                <View style={styles.reviewHeader}>
                  <Text style={styles.reviewerName}>{r.name}</Text>
                  <Text style={styles.reviewLocation}>{r.location}</Text>
                </View>
                <View style={styles.starsRow}>
                  {[1,2,3,4,5].map(s => <Icon key={s} name={s <= r.rating ? 'star' : 'star-border'} size={14} color="#FFD700" />)}
                </View>
                <Text style={styles.reviewText}>{r.review}</Text>
              </View>
            ))}

   
          </View>
        );
      case 'demo':
        return (
          <View style={styles.scene}>
            {product.demoVideo ? (
              <View style={styles.videoLinkContainer}>
                <Icon name="play-circle-outline" size={48} color="#23a2d7" />
                <Text style={styles.videoLinkLabel}>Demo Video</Text>
                <TouchableOpacity
                  style={styles.videoLinkButton}
                  onPress={() => Linking.openURL(product.demoVideo)}
                >
                  <Icon name="open-in-new" size={16} color="#fff" style={{ marginRight: 6 }} />
                  <Text style={styles.videoLinkButtonText}>Watch Video</Text>
                </TouchableOpacity>
                <Text style={styles.videoUrl} numberOfLines={2}>{product.demoVideo}</Text>
              </View>
            ) : (
              <View style={styles.noVideo}>
                <Icon name="videocam-off" size={48} color="#ccc" />
                <Text style={styles.noVideoText}>No demo video available</Text>
              </View>
            )}
          </View>
        );
      default: return null;
    }
  };

  if (!product) return (
    <View style={styles.centered}><Text>Product not found.</Text></View>
  );

  return (
    <View style={styles.container}>
      <Navbar />
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {toastVisible && (
          <Animated.View style={[styles.toast, { opacity: toastOpacity }]}>
            <Text style={styles.toastText}>{toastMessage}</Text>
          </Animated.View>
        )}

        {/* Image Carousel */}
        <Swiper style={styles.carousel} showsButtons={false} dotStyle={styles.dot} activeDotStyle={styles.activeDot}>
          {product.images?.map((img, i) => (
            <Image key={i} source={{ uri: `${BASE}/uploads/${img.url}` }} style={styles.carouselImage} />
          ))}
        </Swiper>

        {/* Product Info */}
        <View style={styles.productInfo}>
          <Text style={styles.productName}>{product.name}</Text>
          <Text style={styles.ratingLine}>★★★★☆ 4.5 (100 reviews)</Text>
          <Text style={styles.price}>
            ₹{product.price}{'  '}
            <Text style={styles.originalPrice}>₹{product.originalPrice}</Text>{'  '}
            <Text style={styles.discount}>({product.discount}% OFF)</Text>
          </Text>
          <Text style={styles.delivery}>✓ Free Delivery | 3-5 Business Days</Text>
          <Text style={styles.warranty}>✓ 2 Years Manufacturer Warranty</Text>
        </View>

        {/* Quantity */}
        <View style={styles.quantityRow}>
          <Text style={styles.qtyLabel}>Quantity:</Text>
          <TouchableOpacity style={styles.qtyBtn} onPress={() => setQuantity(q => Math.max(1, q - 1))}>
            <Icon name="remove" size={20} color="#333" />
          </TouchableOpacity>
          <Text style={styles.qtyValue}>{quantity}</Text>
          <TouchableOpacity style={styles.qtyBtn} onPress={() => setQuantity(q => q + 1)}>
            <Icon name="add" size={20} color="#333" />
          </TouchableOpacity>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionRow}>
          <TouchableOpacity style={[styles.actionBtn, { backgroundColor: '#23a2d7' }]} onPress={handleAddToCart}>
            <Text style={styles.actionBtnText}>Add to Cart</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.actionBtn, { backgroundColor: '#4CAF50' }]} onPress={handleBuyNow}>
            <Text style={styles.actionBtnText}>Buy Now</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.wishBtn} onPress={handleWishlist}>
            <Icon name={isInWishlist ? 'favorite' : 'favorite-border'} size={28} color="#FF5C5C" />
          </TouchableOpacity>
        </View>

        {/* Tabs */}
        <View style={styles.tabBar}>
          {TABS.map((tab, i) => (
            <TouchableOpacity key={tab.key} style={[styles.tabItem, i === tabIndex && styles.activeTab]} onPress={() => setTabIndex(i)}>
              <Text style={[styles.tabText, i === tabIndex && styles.activeTabText]}>{tab.title}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Tab Content */}
        {renderTabContent()}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#EFFBFF' },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  scrollContainer: { flexGrow: 1, paddingBottom: 30 },
  toast: { position: 'absolute', top: 10, left: 20, right: 20, backgroundColor: '#333', padding: 12, borderRadius: 8, alignItems: 'center', zIndex: 999 },
  toastText: { color: '#fff', fontWeight: 'bold' },
  carousel: { height: height * 0.38 },
  carouselImage: { width: '100%', height: '100%', resizeMode: 'cover' },
  dot: { backgroundColor: 'rgba(0,0,0,0.3)', width: 8, height: 8, borderRadius: 4, margin: 3 },
  activeDot: { backgroundColor: '#007BFF', width: 8, height: 8, borderRadius: 4, margin: 3 },
  productInfo: { padding: 15, backgroundColor: '#fff', margin: 10, borderRadius: 10, elevation: 3 },
  productName: { fontSize: 22, fontWeight: 'bold', color: '#333' },
  ratingLine: { fontSize: 15, color: '#FFA500', marginTop: 4 },
  price: { fontSize: 20, fontWeight: 'bold', color: '#000', marginTop: 8 },
  originalPrice: { textDecorationLine: 'line-through', color: 'gray', fontSize: 16 },
  discount: { color: 'green', fontSize: 15 },
  delivery: { fontSize: 13, color: 'green', marginTop: 5 },
  warranty: { fontSize: 13, color: 'gray', marginTop: 3 },
  quantityRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 15, marginTop: 10 },
  qtyLabel: { fontSize: 16, fontWeight: 'bold', color: '#333', marginRight: 10 },
  qtyBtn: { padding: 8, borderWidth: 1, borderColor: '#ddd', borderRadius: 5, marginHorizontal: 8 },
  qtyValue: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  actionRow: { flexDirection: 'row', padding: 15, justifyContent: 'space-between', marginTop: 8 },
  actionBtn: { flex: 1, padding: 14, borderRadius: 8, alignItems: 'center', marginRight: 8 },
  actionBtnText: { color: '#fff', fontSize: 15, fontWeight: 'bold' },
  wishBtn: { padding: 14, backgroundColor: '#fff', borderRadius: 8, borderWidth: 1, borderColor: '#ddd' },
  tabBar: { flexDirection: 'row', backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#ddd', marginTop: 8 },
  tabItem: { flex: 1, paddingVertical: 12, alignItems: 'center' },
  activeTab: { borderBottomWidth: 2, borderBottomColor: '#007BFF' },
  tabText: { fontSize: 13, fontWeight: '600', color: '#666' },
  activeTabText: { color: '#007BFF' },
  scene: { padding: 15 },
  sceneText: { fontSize: 14, color: '#333', lineHeight: 22 },
  sectionTitle: { fontSize: 17, fontWeight: 'bold', marginTop: 16, marginBottom: 10, color: '#333' },
  featureItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  featureText: { marginLeft: 8, fontSize: 14, color: '#333' },
  specRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#eee' },
  specLabel: { fontSize: 14, color: '#666', textTransform: 'capitalize', flex: 1 },
  specValue: { fontSize: 14, fontWeight: 'bold', color: '#333', flex: 1, textAlign: 'right' },
  ratingSummary: { alignItems: 'center', marginBottom: 16 },
  ratingNumber: { fontSize: 40, fontWeight: 'bold', color: '#333' },
  starsRow: { flexDirection: 'row', marginVertical: 4 },
  reviewCount: { fontSize: 13, color: '#666' },
  noReviews: { textAlign: 'center', color: '#999', marginVertical: 20 },
  reviewCard: { backgroundColor: '#f9f9f9', borderRadius: 10, padding: 14, marginBottom: 12 },
  reviewHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  reviewerName: { fontSize: 15, fontWeight: 'bold', color: '#333' },
  reviewLocation: { fontSize: 12, color: '#999' },
  reviewText: { fontSize: 14, color: '#444', marginTop: 6, lineHeight: 20 },
  reviewInput: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 10, marginBottom: 10, fontSize: 14, color: '#333', backgroundColor: '#fff' },
  submitBtn: { backgroundColor: '#29ABE2', padding: 14, borderRadius: 8, alignItems: 'center', marginTop: 6 },
  submitBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 15 },
  videoLinkContainer: { alignItems: 'center', paddingVertical: 30, gap: 12 },
  videoLinkLabel: { fontSize: 16, fontWeight: '600', color: '#333', marginTop: 8 },
  videoLinkButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#23a2d7', paddingVertical: 12, paddingHorizontal: 24, borderRadius: 8, marginTop: 4 },
  videoLinkButtonText: { color: '#fff', fontSize: 15, fontWeight: 'bold' },
  videoUrl: { fontSize: 12, color: '#999', textAlign: 'center', marginTop: 8, paddingHorizontal: 20 },
  noVideo: { alignItems: 'center', paddingVertical: 40 },
  noVideoText: { color: '#999', marginTop: 10, fontSize: 15 },
});

export default ProductScreen;
