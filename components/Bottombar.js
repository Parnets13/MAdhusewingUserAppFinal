import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet, SafeAreaView, Platform } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';

const BottomBar = () => {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.bottomSafeArea}>
      <View style={styles.bottomBarContainer}>
        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('HomeScreen')}>
          <MaterialIcons name="home" size={26} color="#333" />
          <Text style={styles.label}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('ProductPage')}>
          <MaterialIcons name="storefront" size={26} color="#333" />
          <Text style={styles.label}>Shop</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.navItem, styles.centerSlot]} onPress={() => navigation.navigate('ServiceRequest')}>
          <MaterialIcons name="build-circle" size={56} color="#009FE3" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('OrderHistoryScreen')}>
          <MaterialIcons name="receipt-long" size={26} color="#333" />
          <Text style={styles.label}>Order History</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('ProfileScreen')}>
          <MaterialIcons name="person-outline" size={26} color="#333" />
          <Text style={styles.label}>Account</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  bottomSafeArea: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    paddingBottom: Platform.OS === 'android' ? 12 : 0,
  },
  bottomBarContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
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
  centerSlot: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default BottomBar;
