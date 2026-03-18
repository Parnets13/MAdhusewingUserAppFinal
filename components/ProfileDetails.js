import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
  SafeAreaView,
  Platform,
  StatusBar
} from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import BottomBar from './Bottombar';

const ProfileScreen = () => {
  const navigation = useNavigation();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: {
      street: '',
      city: '',
      state: '',
      zip: '',
      country: 'India'
    },
    password: ''
  });
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);
  const [editMode, setEditMode] = useState(false);

  // Fetch user data when component mounts
 
const fetchUserProfile = async () => {
  try {
    const token = await AsyncStorage.getItem('token');
    const userId = await AsyncStorage.getItem('userId');

    if (!token || !userId) {
      throw new Error('Authentication required');
    }

    const response = await axios.post(
      "https://madhusewingmachines.com/api/auth/profile",
      { userId }, // send in body because backend expects POST
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const userData = response.data;
    setFormData({
      name: userData.name || '',
      email: userData.email || '',
      phone: userData.phone || '',
      address: {
        street: userData.address?.street || '',
        city: userData.address?.city || '',
        state: userData.address?.state || '',
        zip: userData.address?.zip || '',
        country: userData.address?.country || 'India'
      },
      password: ''
    });

  } catch (error) {
    console.error('Profile fetch error:', error);
    Alert.alert(
      'Authentication Error',
      'Please login again',
      [{ text: 'OK', onPress: () => navigation.replace('LoginPage') }]
    );
  } finally {
    setLoading(false);
  }
};

  useEffect(() => {

    fetchUserProfile();
  }, []);

  const handleChange = (name, value) => {
    // Check if the field is part of the address object
    if (name.includes('address.')) {
      const addressField = name.split('.')[1];
      setFormData(prev => ({
        ...prev,
        address: {
          ...prev.address,
          [addressField]: value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleUpdate = async () => {
    setMessage(null);
    setError(null);
    setUpdating(true);

    try {
      const token = await AsyncStorage.getItem('token');

      const response = await axios.put(
        "https://madhusewingmachines.com/api/user/update",
        formData,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setMessage('Profile updated successfully!');
      setEditMode(false);
    } catch (err) {
      setError(err.response?.data?.message || "Profile update failed");
    } finally {
      setUpdating(false);
    }
  };

 
  const handleLogout = async () => {
    try {
      await AsyncStorage.multiRemove(['token', 'userId', 'userData']);
      navigation.replace('LoginPage');
      Alert.alert('Logged out', 'You have been successfully logged out');
    } catch (error) {
      console.error('Logout error:', error);
      Alert.alert('Error', 'Failed to logout');
    }
  };

  if (loading) {
    return (
      <View style={[styles.container, styles.center]}>
        <ActivityIndicator size="large" color="#25A1D5" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : (StatusBar.currentHeight || 0)}
    >
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 100 }}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <MaterialIcons name="person" size={22} color="#000" style={{ marginRight: 8 }} />
          <Text style={styles.headerText}>My Profile</Text>
        </View>
        <View style={styles.underline} />
        <TouchableOpacity style={styles.editButton} onPress={() => setEditMode((v) => !v)}>
          <MaterialIcons name={editMode ? "close" : "edit"} size={16} color="#fff" />
          <Text style={styles.editButtonText}>{editMode ? 'Cancel' : 'Edit Profile'}</Text>
        </TouchableOpacity>
      </View>

      {message && (
        <View style={styles.successAlert}>
          <Text style={styles.successText}>{message}</Text>
        </View>
      )}

      {error && (
        <View style={styles.errorAlert}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}

      <View style={styles.card}>
        {/* Personal Information */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Personal Information</Text>

          <View style={styles.inputGroup}>
            <View style={styles.labelContainer}>
              <FontAwesome name="user" size={16} color="#25A1D5" />
              <Text style={styles.label}>Name</Text>
            </View>
            {editMode ? (
              <TextInput
                style={styles.input}
                value={formData.name}
                onChangeText={(text) => handleChange('name', text)}
                placeholder="Enter your name"
              />
            ) : (
              <Text style={styles.value}>{formData.name}</Text>
            )}
          </View>

          <View style={styles.inputGroup}>
            <View style={styles.labelContainer}>
              <MaterialIcons name="email" size={16} color="#25A1D5" />
              <Text style={styles.label}>Email</Text>
            </View>
            <Text style={[styles.value, styles.disabled]}>{formData.email}</Text>
          </View>

          <View style={styles.inputGroup}>
            <View style={styles.labelContainer}>
              <FontAwesome name="phone" size={16} color="#25A1D5" />
              <Text style={styles.label}>Phone</Text>
            </View>
            {editMode ? (
              <TextInput
                style={styles.input}
                value={formData.phone}
                onChangeText={(text) => handleChange('phone', text)}
                placeholder="Enter your phone number"
                keyboardType="phone-pad"
              />
            ) : (
              <Text style={styles.value}>{formData.phone}</Text>
            )}
          </View>
        </View>

        {/* Address Information */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            <FontAwesome name="map-marker" size={16} color="#25A1D5" /> Address
          </Text>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Street</Text>
            {editMode ? (
              <TextInput
                style={styles.input}
                value={formData.address.street}
                onChangeText={(text) => handleChange('address.street', text)}
                placeholder="Street address"
              />
            ) : (
              <Text style={styles.value}>{formData.address.street}</Text>
            )}
          </View>

          <View style={styles.row}>
            <View style={[styles.inputGroup, { flex: 1, marginRight: 10 }]}>
              <Text style={styles.label}>City</Text>
              {editMode ? (
                <TextInput
                  style={styles.input}
                  value={formData.address.city}
                  onChangeText={(text) => handleChange('address.city', text)}
                  placeholder="City"
                />
              ) : (
                <Text style={styles.value}>{formData.address.city}</Text>
              )}
            </View>

            <View style={[styles.inputGroup, { flex: 1 }]}>
              <Text style={styles.label}>State</Text>
              {editMode ? (
                <TextInput
                  style={styles.input}
                  value={formData.address.state}
                  onChangeText={(text) => handleChange('address.state', text)}
                  placeholder="State"
                />
              ) : (
                <Text style={styles.value}>{formData.address.state}</Text>
              )}
            </View>
          </View>

          <View style={styles.row}>
            <View style={[styles.inputGroup, { flex: 1, marginRight: 10 }]}>
              <Text style={styles.label}>ZIP Code</Text>
              {editMode ? (
                <TextInput
                  style={styles.input}
                  value={formData.address.zip}
                  onChangeText={(text) => handleChange('address.zip', text)}
                  placeholder="ZIP Code"
                  keyboardType="numeric"
                />
              ) : (
                <Text style={styles.value}>{formData.address.zip}</Text>
              )}
            </View>

            <View style={[styles.inputGroup, { flex: 1 }]}>
              <Text style={styles.label}>Country</Text>
              {editMode ? (
                <TextInput
                  style={styles.input}
                  value={formData.address.country}
                  onChangeText={(text) => handleChange('address.country', text)}
                  placeholder="Country"
                />
              ) : (
                <Text style={styles.value}>{formData.address.country}</Text>
              )}
            </View>
          </View>
        </View>

        {editMode && (
          <TouchableOpacity
            style={styles.updateButton}
            onPress={handleUpdate}
            disabled={updating}
          >
            {updating ? (
              <ActivityIndicator color="#FFF" />
            ) : (
              <Text style={styles.updateButtonText}>Update Profile</Text>
            )}
          </TouchableOpacity>
        )}
      </View>

      {/* Logout removed as requested */}
    </ScrollView>
    </KeyboardAvoidingView>
    <BottomBar />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: '#fff',
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 0) : 0,
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: 'transparent',
    padding: 16,
  },
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    marginBottom: 16,
    alignItems: 'center',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerText: {
    fontSize: 20,
    fontWeight: '800',
    color: '#000',
    textAlign: 'center',
  },
  underline: {
    width: 120,
    height: 4,
    backgroundColor: '#000',
    marginTop: 8,
    borderRadius: 4,
  },
  cancelText: {
    color: '#ff4444',
    fontSize: 16,
  },
  editButton: {
    marginTop: 10,
    backgroundColor: '#26A0D1',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    flexDirection: 'row',
    alignItems: 'center',
  },
  editButtonText: {
    color: '#fff',
    fontWeight: '700',
    marginLeft: 6,
    fontSize: 12,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  inputGroup: {
    marginBottom: 15,
  },
  labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  label: {
    fontSize: 14,
    color: '#555',
    marginLeft: 8,
  },
  value: {
    fontSize: 16,
    color: '#333',
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: '#f8f9fa',
    borderRadius: 6,
  },
  input: {
    fontSize: 16,
    color: '#333',
    padding: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 6,
    backgroundColor: '#fff',
  },
  disabled: {
    color: '#888',
  },
  row: {
    flexDirection: 'row',
  },
  updateButton: {
    backgroundColor: '#25A1D5',
    borderRadius: 6,
    padding: 15,
    alignItems: 'center',
    marginTop: 10,
  },
  updateButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  // logout removed
  successAlert: {
    backgroundColor: '#d4edda',
    padding: 10,
    borderRadius: 6,
    marginBottom: 15,
  },
  successText: {
    color: '#155724',
    fontSize: 14,
  },
  errorAlert: {
    backgroundColor: '#f8d7da',
    padding: 10,
    borderRadius: 6,
    marginBottom: 15,
  },
  errorText: {
    color: '#721c24',
    fontSize: 14,
  },
});

export default ProfileScreen; 
 
 
 
 
