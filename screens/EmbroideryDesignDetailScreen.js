import React, { useState } from 'react';
import {
  View, Text, Image, TouchableOpacity, ScrollView,
  StyleSheet, Alert, ActivityIndicator, SafeAreaView,
  StatusBar, Platform,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useCart } from '../context/CartContext';

const BASE = 'https://madhusewingmachines.com';

const EmbroideryDesignDetailScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { design } = route.params;
  const { addToCart } = useCart();

  const [mainImage, setMainImage] = useState(design.images?.[0]?.url || '');
  const [selectedMachines, setSelectedMachines] = useState([]);
  const [quantity, setQuantity] = useState(1);

  const toggleMachine = (machine) => {
    setSelectedMachines(prev =>
      prev.find(m => m.name === machine.name)
        ? prev.filter(m => m.name !== machine.name)
        : [...prev, machine]
    );
  };

  const totalPrice = selectedMachines.reduce((sum, m) => sum + m.price, 0) * quantity;

  const buildCartItem = () => ({
    ...design,
    selectedMachines,
    quantity,
    type: 'embroidery-design',
    price: selectedMachines.reduce((sum, m) => sum + m.price, 0),
    totalPrice,
  });

  const handleAddToCart = () => {
    if (selectedMachines.length === 0) {
      Alert.alert('Select Machine', 'Please select at least one machine format');
      return;
    }
    addToCart(buildCartItem());
    Alert.alert('Added', 'Design added to cart successfully!');
  };

  const handleBuyNow = () => {
    if (selectedMachines.length === 0) {
      Alert.alert('Select Machine', 'Please select at least one machine format');
      return;
    }
    addToCart(buildCartItem());
    navigation.navigate('CheckoutScreen');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Icon name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle} numberOfLines={1}>{design.designCode}</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Main Image */}
        <View style={styles.mainImageWrapper}>
          {mainImage ? (
            <Image
              source={{ uri: `${BASE}/uploads/${mainImage}` }}
              style={styles.mainImage}
            />
          ) : (
            <View style={[styles.mainImage, styles.noImage]}>
              <Icon name="image-not-supported" size={48} color="#ccc" />
            </View>
          )}
        </View>

        {/* Thumbnails */}
        {design.images?.length > 1 && (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.thumbRow}>
            {design.images.map((img, i) => (
              <TouchableOpacity key={i} onPress={() => setMainImage(img.url)}>
                <Image
                  source={{ uri: `${BASE}/uploads/${img.url}` }}
                  style={[styles.thumb, mainImage === img.url && styles.thumbActive]}
                />
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}

        <View style={styles.body}>
          <Text style={styles.code}>{design.designCode}</Text>
          <Text style={styles.name}>{design.name}</Text>

          {/* Dimensions */}
          {design.dimensions && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Dimensions</Text>
              <Text style={styles.detail}>Height: {design.dimensions.height}</Text>
              <Text style={styles.detail}>Width: {design.dimensions.width}</Text>
            </View>
          )}

          {/* Stitch Details */}
          {design.stitchDetails && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Stitch Details</Text>
              <Text style={styles.detail}>Count: {design.stitchDetails.count}</Text>
              {design.stitchDetails.speed && (
                <Text style={styles.detail}>Speed: {design.stitchDetails.speed}</Text>
              )}
            </View>
          )}

          {/* Price */}
          <View style={styles.priceRow}>
            {selectedMachines.length > 0 ? (
              <Text style={styles.price}>₹{totalPrice}</Text>
            ) : (
              <Text style={styles.priceHint}>Select machine(s) to see price</Text>
            )}
          </View>

          {/* Machine Selection */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Select Machine(s)</Text>
            <Text style={styles.hint}>
              {selectedMachines.length} selected · Total: ₹{totalPrice}
            </Text>
            {design.compatibleMachines?.length > 0 ? (
              design.compatibleMachines.map((machine, i) => {
                const selected = !!selectedMachines.find(m => m.name === machine.name);
                return (
                  <TouchableOpacity
                    key={i}
                    style={[styles.machineRow, selected && styles.machineRowSelected]}
                    onPress={() => toggleMachine(machine)}
                    activeOpacity={0.8}
                  >
                    <Icon
                      name={selected ? 'check-box' : 'check-box-outline-blank'}
                      size={22}
                      color={selected ? '#667eea' : '#aaa'}
                    />
                    <Text style={styles.machineName}>{machine.name}</Text>
                    <Text style={styles.machinePrice}>₹{machine.price}</Text>
                  </TouchableOpacity>
                );
              })
            ) : (
              <Text style={styles.noMachines}>No compatible machines available</Text>
            )}
          </View>

          {/* Quantity */}
          <View style={styles.qtyRow}>
            <Text style={styles.sectionTitle}>Quantity</Text>
            <View style={styles.qtyControls}>
              <TouchableOpacity style={styles.qtyBtn} onPress={() => setQuantity(q => Math.max(1, q - 1))}>
                <Icon name="remove" size={20} color="#333" />
              </TouchableOpacity>
              <Text style={styles.qtyValue}>{quantity}</Text>
              <TouchableOpacity style={styles.qtyBtn} onPress={() => setQuantity(q => q + 1)}>
                <Icon name="add" size={20} color="#333" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Description */}
          {design.description && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Description</Text>
              <Text style={styles.detail}>{design.description}</Text>
            </View>
          )}

          {/* Tags */}
          {design.tags?.length > 0 && (
            <View style={styles.tagsRow}>
              {design.tags.map((tag, i) => (
                <View key={i} style={styles.tag}>
                  <Text style={styles.tagText}>{tag}</Text>
                </View>
              ))}
            </View>
          )}
        </View>
      </ScrollView>

      {/* Bottom Actions */}
      <View style={styles.actions}>
        <TouchableOpacity style={styles.cartBtn} onPress={handleAddToCart}>
          <Icon name="shopping-cart" size={20} color="#667eea" />
          <Text style={styles.cartBtnText}>Add to Cart</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.buyBtn} onPress={handleBuyNow}>
          <Text style={styles.buyBtnText}>Buy Now</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 16, paddingVertical: 12,
    backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#eee',
  },
  backBtn: { padding: 4 },
  headerTitle: { fontSize: 16, fontWeight: 'bold', color: '#333', flex: 1, textAlign: 'center' },
  scroll: { paddingBottom: 100 },
  mainImageWrapper: { backgroundColor: '#000' },
  mainImage: { width: '100%', height: 300, resizeMode: 'contain' },
  noImage: { justifyContent: 'center', alignItems: 'center' },
  thumbRow: { paddingHorizontal: 12, paddingVertical: 10, backgroundColor: '#f9f9f9' },
  thumb: { width: 64, height: 64, borderRadius: 6, marginRight: 8, borderWidth: 2, borderColor: 'transparent', resizeMode: 'contain', backgroundColor: '#000' },
  thumbActive: { borderColor: '#667eea' },
  body: { padding: 16 },
  code: { fontSize: 20, fontWeight: 'bold', color: '#333' },
  name: { fontSize: 14, color: '#666', marginTop: 4, marginBottom: 12 },
  section: { marginBottom: 16 },
  sectionTitle: { fontSize: 15, fontWeight: 'bold', color: '#333', marginBottom: 8 },
  detail: { fontSize: 14, color: '#555', marginBottom: 2 },
  priceRow: { marginBottom: 16 },
  price: { fontSize: 28, fontWeight: 'bold', color: '#28a745' },
  priceHint: { fontSize: 14, color: '#999' },
  hint: { fontSize: 12, color: '#888', marginBottom: 10 },
  machineRow: {
    flexDirection: 'row', alignItems: 'center',
    padding: 12, borderRadius: 8, borderWidth: 1, borderColor: '#eee',
    marginBottom: 8, backgroundColor: '#fafafa',
  },
  machineRowSelected: { borderColor: '#667eea', backgroundColor: '#f0f0ff' },
  machineName: { flex: 1, fontSize: 14, color: '#333', marginLeft: 10 },
  machinePrice: { fontSize: 14, fontWeight: 'bold', color: '#28a745' },
  noMachines: { color: '#999', fontSize: 14 },
  qtyRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 },
  qtyControls: { flexDirection: 'row', alignItems: 'center' },
  qtyBtn: { padding: 8, borderWidth: 1, borderColor: '#ddd', borderRadius: 6, marginHorizontal: 8 },
  qtyValue: { fontSize: 18, fontWeight: 'bold', color: '#333', minWidth: 30, textAlign: 'center' },
  tagsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tag: { backgroundColor: '#e9ecef', borderRadius: 12, paddingHorizontal: 10, paddingVertical: 4 },
  tagText: { fontSize: 12, color: '#555' },
  actions: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    flexDirection: 'row', padding: 12, backgroundColor: '#fff',
    borderTopWidth: 1, borderTopColor: '#eee', gap: 10,
  },
  cartBtn: {
    flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    borderWidth: 2, borderColor: '#667eea', borderRadius: 10, paddingVertical: 14,
  },
  cartBtnText: { color: '#667eea', fontWeight: 'bold', fontSize: 15, marginLeft: 6 },
  buyBtn: {
    flex: 1, backgroundColor: '#667eea', borderRadius: 10,
    alignItems: 'center', justifyContent: 'center', paddingVertical: 14,
  },
  buyBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 15 },
});

export default EmbroideryDesignDetailScreen;
