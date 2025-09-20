import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';

const BottomBar = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      {/* Home Button - No Action */}
      <TouchableOpacity style={styles.navItem}>
        <MaterialIcons name="home" size={28} color="#333" />
        <Text style={styles.label}>Home</Text>
      </TouchableOpacity>

      {/* Service Request - Keep Same */}
      <TouchableOpacity style={styles.largeIcon} onPress={() => navigation.navigate('ServiceRequest')}>
        <MaterialIcons name="build-circle" size={60} color="#009FE3" />
      </TouchableOpacity>

      {/* Account Button - Corrected Navigation */}
     <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('ProfileScreen')}>
  <MaterialIcons name="person" size={28} color="#333" />
  <Text style={styles.label}>Account</Text>
</TouchableOpacity>

    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 70,
    backgroundColor: '#fff',
    borderRadius: 35,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    paddingHorizontal: 40,
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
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

export default BottomBar;
