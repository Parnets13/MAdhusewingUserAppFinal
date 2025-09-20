import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons'; 

const menuItems = [
  { name: 'Profile', icon: 'document-text', screen: 'ProfileScreen' },
  { name: 'Earning Amount', icon: 'cash', screen: 'Revenue' },
  // { name: 'Face Update', icon: 'camera', screen: 'FaceUpdateScreen' },
  { name: 'Calendar', icon: 'calendar', screen: 'CalendarScreen' },
  // { name: 'Money', icon: 'wallet', screen: 'MoneyScreen' },
  { name: 'Bank details update', icon: 'create', screen: 'BankDetailScreen' },
  { name: 'Leave Update', icon: 'exit', screen: 'LeaveScreen' },      
  { name: 'Logout', icon: 'logout', screen: 'Login' },
];
const MenuScreen = () => {
  const navigation = useNavigation();
  return (  
    <View style={styles.container}>
      <View style={styles.header}>
        <Image source={{ uri: 'https://th.bing.com/th/id/OIP.IGNf7GuQaCqz_RPq5wCkPgHaLH?w=123&h=185&c=7&r=0&o=5&dpr=1.6&pid=1.7' }} style={styles.profileImage} />
        <View style={styles.profileInfo}>
          <Text style={styles.name}>Kiran Kumar</Text>
          <Text style={styles.rating}>★ 4.95</Text>
          {/* <Text style={styles.referral}>Share visiting card</Text>
          <Text style={styles.referralBonus}>upto ₹100 for each referral</Text> */}
        </View>
      </View>
      <ScrollView>
        {menuItems.map((item, index) => (
          <TouchableOpacity key={index} style={styles.menuItem} onPress={() => navigation.navigate(item.screen)}>
            <View style={styles.menuContent}>
              <Icon name={item.icon} size={24} color="#fff" style={styles.icon} />
              <Text style={styles.menuText}>{item.name}</Text>
            </View>
            <Icon name="chevron-forward" size={24} color="#000" />
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', backgroundColor: '#25a1d6', padding: 20, alignItems: 'center' },
  profileImage: { width: 60, height: 60, borderRadius: 30, marginRight: 15 },
  profileInfo: { flex: 1 },   
  name: { fontSize: 18, fontWeight: 'bold', color: '#fff' },
  rating: { fontSize: 16, color: 'red', fontWeight: 'bold' },
  referral: { fontSize: 14, fontWeight: 'bold', color: '#fff' },
  referralBonus: { fontSize: 14, color: 'lightgreen' },
  menuItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 15, borderBottomWidth: 1, borderBottomColor: '#ddd' },
  menuContent: { flexDirection: 'row', alignItems: 'center' },
  icon: { backgroundColor: '#25a1d6', padding: 10, borderRadius: 50, marginRight: 15 },  
  menuText: { fontSize: 16, fontWeight: '500' },
});
export default MenuScreen;
