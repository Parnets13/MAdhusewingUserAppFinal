import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Platform,
  ActivityIndicator,
  KeyboardAvoidingView,
  Image
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import DocumentPicker from 'react-native-document-picker';
import Toast from 'react-native-toast-message';
import Icon from 'react-native-vector-icons/MaterialIcons';

const RegisterScreen = ({ navigation }) => {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    dateOfBirth: new Date(new Date().setFullYear(new Date().getFullYear() - 18)),
    gender: '',
    address: '',
    experience: '',
    password: '',
    confirmPassword: '',
    resume: null,
  });
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [genderOptions] = useState(['Male', 'Female', 'Other']);
  const [experienceOptions] = useState(['0-1 years', '1-3 years', '3-5 years', '5+ years']);

  const handleChange = (name, value) => {
    setForm({ ...form, [name]: value });
  };

  const handleDateChange = (_, selectedDate) => {
    setShowDatePicker(Platform.OS === 'ios');
    if (selectedDate) {
      setForm({ ...form, dateOfBirth: selectedDate });
    }
  };

  const handleFileUpload = async () => {
    try {
      const result = await DocumentPicker.pick({
        type: [DocumentPicker.types.pdf, DocumentPicker.types.doc, DocumentPicker.types.docx],
      });
      setForm({ ...form, resume: result[0] });
      Toast.show({
        type: 'success',
        text1: 'Resume uploaded',
        text2: 'Your resume has been selected successfully',
        visibilityTime: 3000,
        position: 'top'
      });
    } catch (err) {
      if (DocumentPicker.isCancel(err)) {
        Toast.show({
          type: 'info',
          text1: 'Selection cancelled',
          text2: 'You cancelled the document selection',
          visibilityTime: 3000,
          position: 'top'
        });
      } else {
        console.error('Document Picker Error:', err);
        Toast.show({
          type: 'error',
          text1: 'Upload failed',
          text2: 'Failed to upload resume. Please try again.',
          visibilityTime: 3000,
          position: 'top'
        });                             
      }
    }
  };

  const validateForm = () => {
    const {
      fullName,
      email,
      phone,
      password,
      confirmPassword,
      gender,
      address,
      experience,
      resume
    } = form;

    if (!fullName.trim()) {
      Toast.show({
        type: 'error',
        text1: 'Validation Error',
        text2: 'Please enter your full name',
        visibilityTime: 2000,
        position: 'top'
      });
      return false;
    }

    if (!/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(email)) {
      Toast.show({
        type: 'error',
        text1: 'Validation Error',
        text2: 'Please enter a valid email',
        visibilityTime: 2000,
        position: 'top'
      });
      return false;
    }

    if (!/^[0-9]{10,15}$/.test(phone)) {
      Toast.show({
        type: 'error',
        text1: 'Validation Error',
        text2: 'Please enter a valid phone number (10-15 digits)',
        visibilityTime: 2000,
        position: 'top'
      });
      return false;
    }

    if (password.length < 6) {
      Toast.show({
        type: 'error',
        text1: 'Validation Error',
        text2: 'Password must be at least 6 characters',
        visibilityTime: 2000,
        position: 'top'
      });
      return false;
    }

    if (password !== confirmPassword) {
      Toast.show({
        type: 'error',
        text1: 'Validation Error',
        text2: 'Passwords do not match',
        visibilityTime: 2000,
        position: 'top'
      });
      return false;
    }

    if (!gender) {
      Toast.show({
        type: 'error',
        text1: 'Validation Error',
        text2: 'Please select your gender',
        visibilityTime: 2000,
        position: 'top'
      });
      return false;
    }

    if (!address.trim()) {
      Toast.show({
        type: 'error',
        text1: 'Validation Error',
        text2: 'Please enter your address',
        visibilityTime: 2000,
        position: 'top'
      });
      return false;
    }

    if (!experience) {
      Toast.show({
        type: 'error',
        text1: 'Validation Error',
        text2: 'Please select your experience level',
        visibilityTime: 2000,
        position: 'top'
      });
      return false;
    }

    if (!resume) {
      Toast.show({
        type: 'error',
        text1: 'Validation Error',
        text2: 'Please upload your resume',
        visibilityTime: 2000,
        position: 'top'
      });
      return false;
    }

    return true;
  };

  const handleRegister = () => {
    if (!validateForm()) return;

    setIsLoading(true);

    // Simulate API call with a timeout
    setTimeout(() => {
      // Check if email is already registered (for demo purposes)
      if (form.email.toLowerCase() === 'test@example.com') {
        Toast.show({
          type: 'error',
          text1: 'Registration Error',
          text2: 'This email is already registered.',
          visibilityTime: 3000,
          position: 'top'
        });
      } else {
        // Log the form data that would be sent to the server
        console.log('Registration data:', {
          fullName: form.fullName.trim(),
          email: form.email.trim().toLowerCase(),
          phone: form.phone.trim(),
          password: form.password,
          dateOfBirth: form.dateOfBirth.toISOString().split('T')[0],
          gender: form.gender,
          address: form.address.trim(),
          experience: form.experience,
          resume: form.resume ? form.resume.name : null,
        });

        // Show success message
        Toast.show({
          type: 'success',
          text1: 'Registration Successful',
          text2: 'Welcome to our technician network!',
          visibilityTime: 3000,
          position: 'top',
          onHide: () => navigation.replace('Login')
        });
      }

      setIsLoading(false);
    }, 1500); // Simulate network delay
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1 }}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <Image
            source={require('../assets/Images/msmlogo.png')}
            style={styles.logo}
          />
          <Text style={styles.title}>Join Our Technician Network</Text>
          <Text style={styles.subtitle}>Fill in your details to get started</Text>
        </View>

        <View style={styles.card}>
          <View style={styles.formGroup}>
            <Text style={styles.label}>Full Name *</Text>
            <View style={styles.inputContainer}>
              <Icon name="person" size={20} color="#6e6e6e" style={styles.icon} />
              <TextInput
                placeholder="John Doe"
                style={styles.input}
                value={form.fullName}
                onChangeText={(text) => handleChange('fullName', text)}
                placeholderTextColor="#999"
              />
            </View>
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Email *</Text>
            <View style={styles.inputContainer}>
              <Icon name="email" size={20} color="#6e6e6e" style={styles.icon} />
              <TextInput
                placeholder="john@example.com"
                style={styles.input}
                keyboardType="email-address"
                autoCapitalize="none"
                value={form.email}
                onChangeText={(text) => handleChange('email', text)}
                placeholderTextColor="#999"
              />
            </View>
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Phone *</Text>
            <View style={styles.inputContainer}>
              <Icon name="phone" size={20} color="#6e6e6e" style={styles.icon} />
              <TextInput
                placeholder="9876543210"
                style={styles.input}
                keyboardType="phone-pad"
                value={form.phone}
                onChangeText={(text) => handleChange('phone', text)}
                placeholderTextColor="#999"
              />
            </View>
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Date of Birth *</Text>
            <TouchableOpacity
              style={styles.inputContainer}
              onPress={() => setShowDatePicker(true)}
            >
              <Icon name="event" size={20} color="#6e6e6e" style={styles.icon} />
              <Text style={[styles.input, { color: form.dateOfBirth ? '#333' : '#999' }]}>
                {form.dateOfBirth.toLocaleDateString() || 'Select your date of birth'}
              </Text>
            </TouchableOpacity>

            {showDatePicker && (
              <DateTimePicker
                value={form.dateOfBirth}
                mode="date"
                display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                onChange={handleDateChange}
                maximumDate={new Date(new Date().setFullYear(new Date().getFullYear() - 18))}
              />
            )}
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Gender *</Text>
            <View style={styles.radioGroup}>
              {genderOptions.map((option) => (
                <TouchableOpacity
                  key={option}
                  style={[
                    styles.radioButton,
                    form.gender === option && styles.radioButtonSelected
                  ]}
                  onPress={() => handleChange('gender', option)}
                >
                  <Text style={form.gender === option ? styles.radioButtonTextSelected : styles.radioButtonText}>
                    {option}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Address *</Text>
            <View style={[styles.inputContainer, { height: 80 }]}>
              <Icon name="home" size={20} color="#6e6e6e" style={styles.icon} />
              <TextInput
                placeholder="123 Main St, City, Country"
                style={[styles.input, { height: '100%', textAlignVertical: 'top' }]}
                multiline
                value={form.address}
                onChangeText={(text) => handleChange('address', text)}
                placeholderTextColor="#999"
              />
            </View>
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Experience *</Text>
            <View style={styles.radioGroup}>
              {experienceOptions.map((option) => (
                <TouchableOpacity
                  key={option}
                  style={[
                    styles.radioButton,
                    form.experience === option && styles.radioButtonSelected
                  ]}
                  onPress={() => handleChange('experience', option)}
                >
                  <Text style={form.experience === option ? styles.radioButtonTextSelected : styles.radioButtonText}>
                    {option}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Password *</Text>
            <View style={styles.inputContainer}>
              <Icon name="lock" size={20} color="#6e6e6e" style={styles.icon} />
              <TextInput
                placeholder="At least 6 characters"
                style={styles.input}
                secureTextEntry
                value={form.password}
                onChangeText={(text) => handleChange('password', text)}
                placeholderTextColor="#999"
              />
            </View>
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Confirm Password *</Text>
            <View style={styles.inputContainer}>
              <Icon name="lock-outline" size={20} color="#6e6e6e" style={styles.icon} />
              <TextInput
                placeholder="Re-enter your password"
                style={styles.input}
                secureTextEntry
                value={form.confirmPassword}
                onChangeText={(text) => handleChange('confirmPassword', text)}
                placeholderTextColor="#999"
              />
            </View>
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Resume (PDF/DOC) *</Text>
            <TouchableOpacity
              style={[
                styles.uploadButton,
                form.resume && { borderColor: '#4CAF50' }
              ]}
              onPress={handleFileUpload}
            >
              <View style={styles.uploadButtonContent}>
                <Icon
                  name="attach-file"
                  size={20}
                  color={form.resume ? '#4CAF50' : '#6e6e6e'}
                />
                <Text style={[
                  styles.uploadButtonText,
                  form.resume && { color: '#4CAF50', fontWeight: '600' }
                ]}>
                  {form.resume ? form.resume.name : 'Select Resume File'}
                </Text>
              </View>
            </TouchableOpacity>
            {form.resume && (
              <Text style={styles.fileSizeText}>
                {Math.round(form.resume.size / 1024)} KB
              </Text>
            )}
          </View>

          <TouchableOpacity
            style={styles.registerButton}
            onPress={handleRegister}
            disabled={isLoading}
          >
            {isLoading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.registerButtonText}>Create Account</Text>
            )}
          </TouchableOpacity>
        </View>

        <View style={styles.loginContainer}>
          <Text style={styles.loginText}>Already have an account?</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Login')}>
            <Text style={styles.loginLink}>Sign In</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
      <Toast />
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#f5f7fa',
  },
  header: {
    marginBottom: 20,
    alignItems: 'center',
    paddingTop: 20,
  },
  logo: {
    width: 80,
    height: 80,
    marginBottom: 15,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#2c3e50',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    color: '#7f8c8d',
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  formGroup: {
    marginBottom: 18,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    color: '#34495e',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: '#dfe6e9',
    height: 50,
  },
  icon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: '#2d3436',
    paddingVertical: 0,
  },
  radioGroup: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 5,
  },
  radioButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#dfe6e9',
    marginRight: 8,
    marginBottom: 8,
    backgroundColor: '#f8f9fa',
  },
  radioButtonSelected: {
    backgroundColor: '#3498db',
    borderColor: '#3498db',
  },
  radioButtonText: {
    color: '#7f8c8d',
    fontSize: 14,
  },
  radioButtonTextSelected: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
  uploadButton: {
    height: 50,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    justifyContent: 'center',
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: '#dfe6e9',
    borderStyle: 'dashed',
  },
  uploadButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  uploadButtonText: {
    fontSize: 15,
    color: '#7f8c8d',
    marginLeft: 10,
  },
  fileSizeText: {
    fontSize: 12,
    color: '#7f8c8d',
    marginTop: 4,
    textAlign: 'right',
  },
  registerButton: {
    backgroundColor: '#3498db',
    height: 50,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 5,
    shadowColor: '#3498db',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5,
  },
  registerButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  loginText: {
    color: '#7f8c8d',
    marginRight: 5,
  },
  loginLink: {
    color: '#3498db',
    fontWeight: '600',
  },
});

export default RegisterScreen;