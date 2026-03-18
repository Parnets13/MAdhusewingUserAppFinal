import React, { useState, useEffect } from 'react';
import {
  View, Text, FlatList, Image, TouchableOpacity,
  StyleSheet, ActivityIndicator, SafeAreaView, StatusBar, Platform,
} from 'react-native';
import axios from 'axios';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const BASE = 'https://madhusewingmachines.com';

const EmbroideryDesignsScreen = () => {
  const navigation = useNavigation();
  const [designs, setDesigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    axios.get(`${BASE}/api/embroidery-designs`)
      .then(res => {
        if (res.data.success) setDesigns(res.data.designs);
        else setError('Failed to load designs');
      })
      .catch(() => setError('Failed to load designs'))
      .finally(() => setLoading(false));
  }, []);

  const minPrice = (design) => {
    if (!design.compatibleMachines?.length) return null;
    return Math.min(...design.compatibleMachines.map(m => m.price));
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('EmbroideryDesignDetail', { design: item })}
      activeOpacity={0.85}
    >
      <View style={styles.imageWrapper}>
        {item.images?.length > 0 ? (
          <Image
            source={{ uri: `${BASE}/uploads/${item.images[0].url}` }}
            style={styles.image}
          />
        ) : (
          <View style={[styles.image, styles.noImage]}>
            <Icon name="image-not-supported" size={32} color="#ccc" />
          </View>
        )}
        {item.isNew && (
          <View style={styles.badgeNew}><Text style={styles.badgeText}>NEW</Text></View>
        )}
        {item.discount && (
          <View style={styles.badgeDiscount}><Text style={styles.badgeText}>{item.discount}</Text></View>
        )}
      </View>

      <View style={styles.cardBody}>
        <Text style={styles.designCode}>{item.designCode}</Text>
        <Text style={styles.designName} numberOfLines={1}>{item.name}</Text>
        {item.dimensions && (
          <Text style={styles.meta}>
            {item.dimensions.height} × {item.dimensions.width}
          </Text>
        )}
        {item.stitchDetails?.count && (
          <Text style={styles.meta}>Stitches: {item.stitchDetails.count}</Text>
        )}
        <Text style={styles.price}>
          {minPrice(item) != null ? `From ₹${minPrice(item)}` : 'Price varies'}
        </Text>
      </View>
    </TouchableOpacity>
  );

  if (loading) return (
    <View style={styles.centered}>
      <ActivityIndicator size="large" color="#667eea" />
      <Text style={styles.loadingText}>Loading designs...</Text>
    </View>
  );

  if (error) return (
    <View style={styles.centered}>
      <Text style={styles.errorText}>{error}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Icon name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Embroidery Designs</Text>
        <View style={{ width: 40 }} />
      </View>

      {designs.length === 0 ? (
        <View style={styles.centered}>
          <Icon name="design-services" size={60} color="#ccc" />
          <Text style={styles.emptyText}>No designs available</Text>
        </View>
      ) : (
        <FlatList
          data={designs}
          keyExtractor={item => item._id}
          renderItem={renderItem}
          numColumns={2}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#f4f4f4',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  backBtn: { padding: 4 },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  list: { padding: 8, paddingBottom: 20 },
  card: {
    flex: 1,
    margin: 6,
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  imageWrapper: { position: 'relative' },
  image: { width: '100%', height: 150, backgroundColor: '#000', resizeMode: 'contain' },
  noImage: { justifyContent: 'center', alignItems: 'center' },
  badgeNew: {
    position: 'absolute', top: 6, left: 6,
    backgroundColor: '#dc3545', borderRadius: 4, paddingHorizontal: 6, paddingVertical: 2,
  },
  badgeDiscount: {
    position: 'absolute', top: 6, right: 6,
    backgroundColor: '#28a745', borderRadius: 4, paddingHorizontal: 6, paddingVertical: 2,
  },
  badgeText: { color: '#fff', fontSize: 10, fontWeight: 'bold' },
  cardBody: { padding: 10 },
  designCode: { fontSize: 14, fontWeight: 'bold', color: '#333' },
  designName: { fontSize: 12, color: '#666', marginTop: 2 },
  meta: { fontSize: 11, color: '#999', marginTop: 2 },
  price: { fontSize: 13, fontWeight: 'bold', color: '#28a745', marginTop: 6 },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  loadingText: { marginTop: 10, color: '#666' },
  errorText: { color: 'red', textAlign: 'center' },
  emptyText: { color: '#999', marginTop: 10, fontSize: 16 },
});

export default EmbroideryDesignsScreen;
