import React from 'react';
import { ScrollView, View, StyleSheet, StatusBar, TouchableOpacity, Text } from 'react-native';
import Navbar from "../components/Navbar";  
import ShopByBrand from "../components/ShopByBrand";  
import VideoSection from "../components/VideoSection";
import Reviews from "../components/Reviews";  
import Banner from "../components/Banner";  
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native'; 
import ShopByCategory from '../components/ShopByCategory';
import Sales from '../components/Sales';
import TrendingItems from '../components/TrendingItem';
import TopDiscounts from '../components/TopDiscount';
import ProductList from '../components/ProductList';
import EmbroideryDesignsSection from '../components/EmbroideryDesignsSection';

const Homepage = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>  
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
  

  <Navbar />
      {/* Main Content */}
      <ScrollView 
        style={styles.scrollContainer} 
        showsVerticalScrollIndicator={false} 
        contentContainerStyle={{ paddingTop: 0 }} 
      > 
       
        <Banner />
        <ShopByCategory />
        <ShopByBrand />
        <Sales />
        <EmbroideryDesignsSection />
        <TrendingItems />
        <TopDiscounts />
        {/* <VideoSection /> */}
        <Reviews />
        <ProductList />
      </ScrollView>

      {/* Fixed Bottom Bar */}
      <View style={styles.bottomBarContainer}>
        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('HomeScreen')}>
          <MaterialIcons name="home" size={28} color="#333" />
          <Text style={styles.label}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('ProductPage')}>
          <MaterialIcons name="storefront" size={28} color="#333" />
          <Text style={styles.label}>Shop</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.largeIcon} onPress={() => navigation.navigate('ServiceRequest')}>
          <MaterialIcons name="build-circle" size={60} color="#009FE3" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('OrderHistoryScreen')}>
          <MaterialIcons name="receipt-long" size={28} color="#333" />
          <Text style={styles.label}>Order History</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('ProfileScreen')}>
          <MaterialIcons name="person" size={28} color="#333" />
          <Text style={styles.label}>Account</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({ 
  container: {
    flex: 1,
    backgroundColor: "#fff",  
  },
  // navbarContainer: {
  //   position: "absolute",
  //   top: 0,
  //   left: 0,
  //   right: 0,
  //   zIndex: 10,
  //   backgroundColor: "white",
  //   elevation: 5,
  //   shadowColor: "#000",
  //   shadowOffset: { width: 0, height: 2 },
  //   shadowOpacity: 0.1,
  //   shadowRadius: 5,
  //   paddingVertical: 10,
  // },
  scrollContainer: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  bottomBarContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    height: 70,
    backgroundColor: '#fff',
    borderRadius: 0,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    paddingHorizontal: 0,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0, 
    backgroundColor:'#EFFBFF',
  },
  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  label: {
    fontSize: 12,
    color: '#777',
    marginTop: 3,
  },
  largeIcon: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default Homepage;