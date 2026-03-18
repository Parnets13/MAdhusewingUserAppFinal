import React, { useState } from 'react';
import { 
  View, Text, FlatList, TouchableOpacity, 
  StyleSheet, Modal, Pressable, ScrollView, Alert, ActivityIndicator 
} from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ProfileScreen = () => {
  const navigation = useNavigation();
  const [showSupportModal, setShowSupportModal] = useState(false);
  const [loading, setLoading] = useState(false);

  // Logout function
  const handleLogout = async () => {
    setLoading(true);
    try {
      await AsyncStorage.multiRemove(['token', 'userId', 'userData']);
      navigation.replace('LoginPage'); // Navigate to login
      Alert.alert('Logged out', 'You have been successfully logged out');
    } catch (error) {
      console.error('Logout error:', error);
      Alert.alert('Error', 'Failed to logout');
    } finally {
      setLoading(false);
    }
  };

  const menuItems = [
    { id: '1', name: 'My Profile', icon: 'user', action: () => navigation.navigate('ProfileDetails') },
    { id: '5', name: 'Order History', icon: 'list-alt', action: () => navigation.navigate('OrderHistoryScreen') },
    { id: '6', name: 'Service History', icon: 'wrench', action: () => navigation.navigate('ServiceHistoryScreen') },
    { id: '7', name: 'Privacy Policy', icon: 'shield', action: () => {} },
    { id: '8', name: 'Terms & Conditions', icon: 'file-text', action: () => {} },
    { id: '9', name: 'Help & Support', icon: 'question-circle', action: () => setShowSupportModal(true) },
  ];

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <Text style={styles.headerTitle}>
        <FontAwesome name="user-circle" size={22} color="#333" /> Account
      </Text>
      <FlatList
        data={menuItems}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.menuItem} onPress={item.action}>
            <FontAwesome name={item.icon} size={20} color="#444" />
            <Text style={styles.menuText}>{item.name}</Text>
          </TouchableOpacity>
        )}
        scrollEnabled={false}
      />

      {/* Logout Button */}
      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        {loading ? (
          <ActivityIndicator size="small" color="#fff" />
        ) : (
          <Text style={styles.logoutText}>Logout</Text>
        )}
      </TouchableOpacity>

      <Modal visible={showSupportModal} transparent animationType="fade">
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Need Help?</Text>
            <Text style={styles.modalText}>📞 Call us at: +1 800-123-4567</Text>
            <Pressable style={styles.modalButton} onPress={() => setShowSupportModal(false)}>
              <Text style={styles.modalButtonText}>Close</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollContainer: { flexGrow: 1, backgroundColor: '#F5F5F5' },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    paddingVertical: 18,
    borderBottomWidth: 2,
    borderBottomColor: '#333',
    marginBottom: 5,
    color: '#333',
  },
  menuItem: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    padding: 18, 
    marginHorizontal: 15, 
    borderRadius: 10, 
    backgroundColor: '#fff', 
    elevation: 3, 
    marginTop: 10 
  },
  menuText: { marginLeft: 15, fontSize: 16, color: '#333', flex: 1, fontWeight: '500' },
  logoutButton: {
    backgroundColor: '#ff4444',
    padding: 15,
    marginHorizontal: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
  },
  logoutText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  modalContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.5)' },
  modalContent: { 
    width: 320, 
    padding: 25, 
    backgroundColor: '#fff', 
    borderRadius: 15, 
    alignItems: 'center', 
    elevation: 5 
  },
  modalTitle: { fontSize: 22, fontWeight: 'bold', marginBottom: 10, color: '#23a2d7' },
  modalText: { fontSize: 16, marginBottom: 20, color: '#333' },
  modalButton: { 
    backgroundColor: '#23a2d7', 
    paddingVertical: 10, 
    paddingHorizontal: 20, 
    borderRadius: 10 
  },
  modalButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' }
});

export default ProfileScreen;