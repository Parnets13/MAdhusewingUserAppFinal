import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Image, ActivityIndicator } from 'react-native';
import * as ImagePicker from 'react-native-image-picker';
import LinearGradient from 'react-native-linear-gradient';
import Toast from 'react-native-toast-message';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ServiceRequestForm = ({ navigation }) => {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    phoneNumber: '',
    brand: '',
    model: '',
  });

  const [image, setImage] = useState(null);
  const [video, setVideo] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (key, value) => {
    setForm({ ...form, [key]: value });
  };

  const handleImagePick = () => {
    ImagePicker.launchImageLibrary({ mediaType: 'photo' }, (response) => {
      if (response.didCancel) return;
      if (response.assets && response.assets.length > 0) {
        setImage(response.assets[0]);
      }
    });
  };

  const handleVideoPick = () => {
    ImagePicker.launchImageLibrary({ mediaType: 'video' }, (response) => {
      if (response.didCancel) return;
      if (response.assets && response.assets.length > 0) {
        setVideo(response.assets[0]);
      }
    });
  };

  const handleSubmit = async () => {
    if (!form.address || !form.phoneNumber || !form.brand || !form.model || !image) {
      Toast.show({
        type: 'error',
        text1: 'Missing Fields',
        text2: 'Address, Phone, Brand, Model & Image are required!',
        position: 'top',
      });
      return;
    }

    setLoading(true);

    try {
      const token = await AsyncStorage.getItem('token');
      if (!token) throw new Error('Authentication required');

      const formData = new FormData();
      Object.keys(form).forEach((key) => {
        formData.append(key, form[key]);
      });

      formData.append('image', {
        uri: image.uri,
        name: image.fileName || 'photo.jpg',
        type: image.type || 'image/jpeg',
      });

      if (video) {
        formData.append('video', {
          uri: video.uri,
          name: video.fileName || 'video.mp4',
          type: video.type || 'video/mp4',
        });
      }

      const response = await axios.post(
        'https://madhu-backend.onrender.com/api/service-requests',
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
            'Authorization': `Bearer ${token}`,
          },
        }
      );

      Toast.show({
        type: 'success',
        text1: 'Request Submitted',
        text2: 'Your service request has been sent successfully!',
        position: 'top',
        visibilityTime: 3000,
      });

      setForm({
        firstName: '',
        lastName: '',
        address: '',
        city: '',
        phoneNumber: '',
        brand: '',
        model: '',
      });
      setImage(null);
      setVideo(null);

      setTimeout(() => navigation.goBack(), 3000);

    } catch (error) {
      console.error('Error submitting request:', error);

      let errorMessage = 'Submission failed. Please try again.';
      if (error.response?.status === 401) {
        errorMessage = 'Session expired. Please login again.';
        await AsyncStorage.removeItem('token');
        navigation.navigate('Login');
      }

      Toast.show({
        type: 'error',
        text1: 'Submission Failed',
        text2: errorMessage,
        position: 'top',
        visibilityTime: 4000,
      });

    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Service Request</Text>
      <ScrollView contentContainerStyle={styles.formContainer}>
        <View style={styles.card}>
          {Object.entries({
            firstName: 'account',
            lastName: 'account',
            address: 'map-marker',
            city: 'city',
            phoneNumber: 'phone',
            brand: 'factory',
            model: 'cog',
          }).map(([key, icon]) => (
            <View key={key} style={styles.inputContainer}>
              <Text style={styles.label}>
                {key.replace(/([A-Z])/g, ' $1')}: 
                {['address', 'phoneNumber', 'brand', 'model'].includes(key) && 
                  <Text style={styles.required}>*</Text>}
              </Text>
              <View style={styles.inputWrapper}>
                <Icon name={icon} size={22} color="#0077b6" style={styles.icon} />
                <TextInput
                  style={styles.input}
                  placeholder={`Enter ${key.replace(/([A-Z])/g, ' $1').toLowerCase()}`}
                  placeholderTextColor="#777"
                  keyboardType={key === 'phoneNumber' ? 'numeric' : 'default'}
                  value={form[key]}
                  onChangeText={(text) => handleChange(key, text)}
                />
              </View>
            </View>
          ))}

          {/* Image Upload */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Upload Machine Photo: <Text style={styles.required}>*</Text></Text>
            <TouchableOpacity style={styles.uploadButton} onPress={handleImagePick} disabled={loading}>
              <Icon name="camera" size={22} color="#fff" />
              <Text style={styles.uploadText}>{image ? 'Change Photo' : 'Select Photo'}</Text>
            </TouchableOpacity>
            {image && (
              <Image source={{ uri: image.uri }} style={styles.previewImage} />
            )}
          </View>

          {/* Video Upload */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Upload Video (Optional):</Text>
            <TouchableOpacity style={styles.uploadButton} onPress={handleVideoPick} disabled={loading}>
              <Icon name="video" size={22} color="#fff" />
              <Text style={styles.uploadText}>{video ? 'Change Video' : 'Select Video'}</Text>
            </TouchableOpacity>
            {video && (
              <Text style={{ marginTop: 10, color: '#0077b6' }}>
                📹 {video.fileName || 'video selected'}
              </Text>
            )}
          </View>

          {/* Submit Button */}
          <TouchableOpacity onPress={handleSubmit} disabled={loading}>
            <LinearGradient colors={['#005f99', '#00b4d8']} style={[styles.submitButton, loading && styles.disabledButton]}>
              {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.submitText}>Submit</Text>}
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </ScrollView>
      <Toast />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#eef4f7' },
  title: { fontSize: 26, fontWeight: 'bold', textAlign: 'center', marginBottom: 20, color: '#005f99' },
  formContainer: { alignItems: 'center' },
  card: { width: '100%', backgroundColor: '#fff', padding: 22, borderRadius: 15, elevation: 8 },
  inputContainer: { marginBottom: 15 },
  label: { fontSize: 16, fontWeight: '600', color: '#333', marginBottom: 5 },
  required: { color: 'red' },
  inputWrapper: { flexDirection: 'row', alignItems: 'center', borderWidth: 1.5, borderColor: '#ccc', borderRadius: 10, backgroundColor: '#f9f9f9' },
  icon: { padding: 12 },
  input: { flex: 1, padding: 14, color: '#000', fontSize: 16 },
  uploadButton: { flexDirection: 'row', backgroundColor: '#0077b6', padding: 14, borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginTop: 5 },
  uploadText: { color: '#fff', fontSize: 16, fontWeight: 'bold', marginLeft: 10 },
  previewImage: { width: 110, height: 110, borderRadius: 12, marginTop: 10, borderWidth: 2, borderColor: '#ddd' },
  submitButton: { padding: 16, borderRadius: 10, alignItems: 'center', marginTop: 10, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.3, shadowRadius: 4 },
  disabledButton: { opacity: 0.7 },
  submitText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
});

export default ServiceRequestForm;
