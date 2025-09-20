import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  TextInput,
  Platform,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Toast from 'react-native-toast-message';
import DocumentPicker from 'react-native-document-picker';
import { launchImageLibrary } from 'react-native-image-picker';
import axios from 'axios';

const TechnicianProfileScreen = ({ navigation }) => {
  const [technicianData, setTechnicianData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    experience: '',
  });

  // Fetch technician data
  const fetchTechnicianData = async () => {
    try {
      const token = await AsyncStorage.getItem('technicianToken');
      
      if (!token) {
        Toast.show({
          type: 'error',
          text1: 'Authentication Required',
          text2: 'Please login to view your profile',
        });
        navigation.replace('Login');
        return;
      }

      const response = await axios.get('https://madhu-backend.onrender.com/api/technicians/me', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      setTechnicianData(response.data);
      setFormData({
        fullName: response.data.fullName,
        email: response.data.email,
        phone: response.data.phone,
        address: response.data.address,
        experience: response.data.experience,
      });
    } catch (error) {
      console.error('Profile fetch error:', error);
      Toast.show({
        type: 'error',
        text1: 'Profile Error',
        text2: error.response?.data?.message || 'Failed to load profile data',
      });
      
      if (error.response?.status === 401) {
        await AsyncStorage.removeItem('technicianToken');
        navigation.replace('Login');
      }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTechnicianData();
  }, []);

  const handleInputChange = (name, value) => {
    setFormData({ ...formData, [name]: value });
  };

  const handleUpdateProfile = async () => {
    try {
      setIsLoading(true);
      const token = await AsyncStorage.getItem('technicianToken');

      const response = await axios.put(
        'https://madhu-backend.onrender.com/api/technicians/update',
        formData,
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }
      );

      setTechnicianData(response.data);
      setIsEditing(false);
      Toast.show({
        type: 'success',
        text1: 'Profile Updated',
        text2: 'Your technician profile has been updated successfully',
      });
    } catch (error) {
      console.error('Update error:', error);
      Toast.show({
        type: 'error',
        text1: 'Update Error',
        text2: error.response?.data?.message || 'Failed to update profile',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleResumeUpload = async () => {
    try {
      const res = await DocumentPicker.pick({
        type: [DocumentPicker.types.pdf, DocumentPicker.types.doc, DocumentPicker.types.docx],
      });

      const file = res[0];
      const formData = new FormData();
      formData.append('resume', {
        uri: file.uri,
        name: file.name,
        type: file.type,
      });

      setIsUploading(true);
      const token = await AsyncStorage.getItem('technicianToken');

      const response = await axios.put(
        'https://madhu-backend.onrender.com/api/technicians/resume',
        formData,
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'multipart/form-data',
          },
        }
      );

      setTechnicianData(prev => ({ ...prev, resume: response.data.resume }));
      Toast.show({
        type: 'success',
        text1: 'Resume Updated',
        text2: 'Your resume has been updated successfully',
      });
    } catch (err) {
      if (DocumentPicker.isCancel(err)) {
        return;
      }
      console.error('Upload error:', err);
      Toast.show({
        type: 'error',
        text1: 'Upload Error',
        text2: err.response?.data?.message || 'Failed to upload resume',
      });
    } finally {
      setIsUploading(false);
    }
  };

  const handleAvatarChange = async () => {
    const result = await launchImageLibrary({
      mediaType: 'photo',
      quality: 0.8,
    });

    if (result.didCancel) return;

    // Here you would upload the avatar to your backend
    // Similar to handleResumeUpload but for avatar image
    Toast.show({
      type: 'info',
      text1: 'Coming Soon',
      text2: 'Avatar update feature will be available soon',
    });
  };

  const handleLogout = async () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Logout',
          onPress: async () => {
            await AsyncStorage.removeItem('technicianToken');
            Toast.show({
              type: 'success',
              text1: 'Logged Out',
              text2: 'You have been logged out successfully',
            });
            navigation.replace('Login');
          },
          style: 'destructive',
        },
      ],
      { cancelable: false }
    );
  };

  const viewResume = () => {
    if (!technicianData?.resume) {
      Toast.show({
        type: 'info',
        text1: 'No Resume',
        text2: 'You have not uploaded a resume yet',
      });
      return;
    }
    
    navigation.navigate('ResumeViewer', { 
      resumeUrl: `https://madhu-backend.onrender.com/uploads/${technicianData.resume}` 
    });
  };

  if (isLoading && !technicianData) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#25a1d6" />
      </View>
    );
  }

  if (!technicianData) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Failed to load technician data</Text>
        <TouchableOpacity
          style={styles.retryButton}
          onPress={fetchTechnicianData}
        >
          <Text style={styles.retryButtonText}>Try Again</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.retryButton, { marginTop: 10, backgroundColor: '#ff5252' }]}
          onPress={() => navigation.replace('Login')}
        >
          <Text style={styles.retryButtonText}>Go to Login</Text>
        </TouchableOpacity>
      </View>                  
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={handleAvatarChange}>
          <View style={styles.avatarContainer}>
            <Image
              source={technicianData.avatar 
                ? { uri: `https://madhu-backend.onrender.com/${technicianData.avatar}` }
                : require('../assets/Images/msmlogo.png')
              } 
              style={styles.avatar}
            />
            <View style={styles.avatarEditIcon}>
              <Icon name="edit" size={18} color="#fff" />
            </View>
          </View>
        </TouchableOpacity>

        {isEditing ? (
          <TextInput
            style={[styles.name, styles.editableInput]}
            value={formData.fullName}
            onChangeText={(text) => handleInputChange('fullName', text)}
          />
        ) : (
          <Text style={styles.name}>{technicianData.fullName}</Text>
        )}
        <Text style={styles.title}>{technicianData.experience} Technician</Text>
        <Text style={[
          styles.approvalStatus,
          { color: technicianData.isApproved ? '#4CAF50' : '#FF9800' }
        ]}>
          Status: {technicianData.isApproved ? 'Approved' : 'Pending Approval'}
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Personal Information</Text>

        <View style={styles.infoItem}>
          <Icon name="email" size={20} color="#6e6e6e" />
          <Text style={styles.infoText}>{technicianData.email}</Text>
        </View>

        <View style={styles.infoItem}>
          <Icon name="phone" size={20} color="#6e6e6e" />
          {isEditing ? (
            <TextInput
              style={[styles.infoText, styles.editableInput]}
              value={formData.phone}
              onChangeText={(text) => handleInputChange('phone', text)}
              keyboardType="phone-pad"
            />
          ) : (
            <Text style={styles.infoText}>{technicianData.phone}</Text>
          )}
        </View>

        <View style={styles.infoItem}>
          <Icon name="home" size={20} color="#6e6e6e" />
          {isEditing ? (
            <TextInput
              style={[styles.infoText, styles.editableInput, { height: 80 }]}
              value={formData.address}
              onChangeText={(text) => handleInputChange('address', text)}
              multiline
            />
          ) : (
            <Text style={styles.infoText}>{technicianData.address}</Text>
          )}
        </View>

        <View style={styles.infoItem}>
          <Icon name="work" size={20} color="#6e6e6e" />
          {isEditing ? (
            <TextInput
              style={[styles.infoText, styles.editableInput]}
              value={formData.experience}
              onChangeText={(text) => handleInputChange('experience', text)}
            />
          ) : (
            <Text style={styles.infoText}>{technicianData.experience}</Text>
          )}
        </View>

        <View style={styles.infoItem}>
          <Icon name="event" size={20} color="#6e6e6e" />
          <Text style={styles.infoText}>
            {new Date(technicianData.dateOfBirth).toLocaleDateString()}
          </Text>
        </View>

        <View style={styles.infoItem}>
          <Icon name="person" size={20} color="#6e6e6e" />
          <Text style={styles.infoText}>{technicianData.gender}</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Professional Documents</Text>
        
        <TouchableOpacity 
          style={styles.documentButton}
          onPress={viewResume}
          disabled={!technicianData.resume}
        >
          <Icon 
            name="description" 
            size={24} 
            color={technicianData.resume ? '#25a1d6' : '#6e6e6e'} 
          />
          <Text style={[
            styles.documentButtonText,
            !technicianData.resume && { color: '#6e6e6e' }
          ]}>
            {technicianData.resume ? 'View Resume' : 'No Resume Uploaded'}
          </Text>
          <Icon name="chevron-right" size={24} color="#6e6e6e" />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionButton, styles.uploadButton]}
          onPress={handleResumeUpload}
          disabled={isUploading}
        >
          {isUploading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <>
              <Icon name="cloud-upload" size={20} color="#fff" style={{ marginRight: 8 }} />
              <Text style={styles.actionButtonText}>Upload New Resume</Text>
            </>
          )}
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Account Actions</Text>
        
        {isEditing ? (
          <>
            <TouchableOpacity
              style={[styles.actionButton, styles.saveButton]}
              onPress={handleUpdateProfile}
              disabled={isLoading}
            >
              {isLoading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.actionButtonText}>Save Changes</Text>
              )}
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.actionButton, styles.cancelButton]}
              onPress={() => setIsEditing(false)}
              disabled={isLoading}
            >
              <Text style={styles.actionButtonText}>Cancel</Text>
            </TouchableOpacity>
          </>
        ) : (
          <>
            <TouchableOpacity
              style={[styles.actionButton, styles.editButton]}
              onPress={() => setIsEditing(true)}
            >
              <Text style={styles.actionButtonText}>Edit Profile</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.actionButton, styles.logoutButton]}
              onPress={handleLogout}
            >
              <Text style={styles.actionButtonText}>Logout</Text>
            </TouchableOpacity>
          </>
        )}
      </View>

      <Toast />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#f8f8f8',
    paddingBottom: 30,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    fontSize: 16,
    color: '#ff5252',
    marginBottom: 20,
    textAlign: 'center',
  },
  retryButton: {
    backgroundColor: '#25a1d6',
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 8,
  },
  retryButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  header: {
    alignItems: 'center',
    paddingVertical: 30,
    backgroundColor: '#fff',
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 15,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: '#25a1d6',
  },
  avatarEditIcon: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    backgroundColor: '#25a1d6',
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#fff',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
    textAlign: 'center',
  },
  title: {
    fontSize: 16,
    color: '#6e6e6e',
    marginBottom: 5,
  },
  approvalStatus: {
    fontSize: 14,
    fontWeight: '500',
  },
  section: {
    backgroundColor: '#fff',
    marginHorizontal: 15,
    marginBottom: 15,
    borderRadius: 10,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  infoText: {
    fontSize: 16,
    color: '#555',
    marginLeft: 10,
    flex: 1,
  },
  editableInput: {
    backgroundColor: '#f8f8f8',
    borderRadius: 8,
    padding: 10,
    marginLeft: 10,
    flex: 1,
    borderWidth: 1,
    borderColor: '#e1e1e1',
    fontSize: 16,
    color: '#333',
  },
  documentButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 15,
    backgroundColor: '#f8f8f8',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e1e1e1',
    marginBottom: 15,
  },
  documentButtonText: {
    flex: 1,
    fontSize: 16,
    marginLeft: 10,
  },
  actionButton: {
    paddingVertical: 14,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
    flexDirection: 'row',
  },
  editButton: {
    backgroundColor: '#25a1d6',
  },
  uploadButton: {
    backgroundColor: '#FF9800',
  },
  logoutButton: {
    backgroundColor: '#ff5252',
  },
  saveButton: {
    backgroundColor: '#4CAF50',
  },
  cancelButton: {
    backgroundColor: '#6e6e6e',
  },
  actionButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default TechnicianProfileScreen;