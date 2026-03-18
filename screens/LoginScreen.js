import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Image,
  Modal
} from "react-native";
import axios from 'axios';
import AsyncStorage from "@react-native-async-storage/async-storage";
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const BASE_URL = "https://madhusewingmachines.com/api/auth";

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // Forgot password modal state
  const [fpVisible, setFpVisible] = useState(false);
  const [fpStep, setFpStep] = useState(1); // 1=email, 2=otp, 3=new password
  const [fpEmail, setFpEmail] = useState("");
  const [fpOtp, setFpOtp] = useState("");
  const [fpNewPassword, setFpNewPassword] = useState("");
  const [fpConfirmPassword, setFpConfirmPassword] = useState("");
  const [fpLoading, setFpLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Please enter both email and password");
      return;
    }
    setLoading(true);
    try {
      const response = await axios.post(`${BASE_URL}/login`, { email, password });
      const { token, userId } = response.data;
      if (token && userId) {
        await AsyncStorage.setItem('token', token);
        await AsyncStorage.setItem('userId', userId.toString());
        navigation.replace("HomeScreen");
      } else {
        throw new Error("Token or User ID missing in response");
      }
    } catch (error) {
      Alert.alert("Error", error.response?.data?.message || error.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const openForgotPassword = () => {
    setFpStep(1);
    setFpEmail("");
    setFpOtp("");
    setFpNewPassword("");
    setFpConfirmPassword("");
    setFpVisible(true);
  };

  const handleSendOtp = async () => {
    if (!fpEmail) return Alert.alert("Error", "Please enter your email");
    setFpLoading(true);
    try {
      await axios.post(`${BASE_URL}/forgot-password`, { email: fpEmail });
      setFpStep(2);
    } catch (error) {
      Alert.alert("Error", error.response?.data?.message || "Failed to send OTP");
    } finally {
      setFpLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    if (!fpOtp) return Alert.alert("Error", "Please enter the OTP");
    setFpLoading(true);
    try {
      await axios.post(`${BASE_URL}/verify-otp`, { email: fpEmail, otp: fpOtp });
      setFpStep(3);
    } catch (error) {
      Alert.alert("Error", error.response?.data?.message || "Invalid OTP");
    } finally {
      setFpLoading(false);
    }
  };

  const handleResetPassword = async () => {
    if (!fpNewPassword || !fpConfirmPassword)
      return Alert.alert("Error", "Please fill in both fields");
    if (fpNewPassword !== fpConfirmPassword)
      return Alert.alert("Error", "Passwords do not match");
    setFpLoading(true);
    try {
      await axios.post(`${BASE_URL}/reset-password`, { email: fpEmail, newPassword: fpNewPassword });
      Alert.alert("Success", "Password reset successfully");
      setFpVisible(false);
    } catch (error) {
      Alert.alert("Error", error.response?.data?.message || "Failed to reset password");
    } finally {
      setFpLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <View style={styles.content}>
        {/* Top illustration + logo */}
        <Image
          source={require('../assets/Images/login-security.gif')}
          style={styles.illustration}
          resizeMode="contain"
        />
        <Image
          source={require('../assets/Images/msmlogo.png')}
          style={styles.logo}
          resizeMode="contain"
        />

        <Text style={styles.title}>Log in!</Text>
        <Text style={styles.subtitle}>
          Explore, learn, and grow with us. Enjoy a seamless and enriching journey—let's begin!
        </Text>

        {/* Email */}
        <Text style={styles.label}>Email</Text>
        <View style={styles.inputContainer}>
          <MaterialIcons name="mail-outline" size={22} color="#555" style={styles.leftIcon} />
          <TextInput
            style={styles.inputField}
            placeholder="Enter your email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            placeholderTextColor="#bbb"
          />
        </View>

        {/* Password */}
        <Text style={styles.label}>Password</Text>
        <View style={styles.inputContainer}>
          <MaterialIcons name="lock-outline" size={22} color="#555" style={styles.leftIcon} />
          <TextInput
            style={styles.inputField}
            placeholder="Enter your password"
            secureTextEntry={!showPassword}
            value={password}
            onChangeText={setPassword}
            placeholderTextColor="#bbb"
          />
          <TouchableOpacity onPress={() => setShowPassword(v => !v)}>
            <MaterialIcons name={showPassword ? "visibility" : "visibility-off"} size={22} color="#999" />
          </TouchableOpacity>
        </View>

        {/* Login button */}
        <TouchableOpacity style={styles.button} onPress={handleLogin} disabled={loading}>
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Log in</Text>}
        </TouchableOpacity>

        {/* Forgot password */}
        <TouchableOpacity style={styles.forgotPassword} onPress={openForgotPassword}>
          <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
        </TouchableOpacity>

        {/* Sign up */}
        <View style={styles.signupContainer}>
          <Text style={styles.signupText}>Don't have an account? </Text>
          <TouchableOpacity onPress={() => navigation.navigate("RegisterScreen")}>
            <Text style={styles.signupLink}>Sign up</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Forgot Password Modal */}
      <Modal visible={fpVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>
              {fpStep === 1 ? 'Forgot Password' : fpStep === 2 ? 'Enter OTP' : 'New Password'}
            </Text>
            <Text style={styles.modalSubtitle}>
              {fpStep === 1
                ? 'Enter your email to receive an OTP'
                : fpStep === 2
                ? `OTP sent to ${fpEmail}`
                : 'Set your new password'}
            </Text>

            {fpStep === 1 && (
              <>
                <TextInput
                  style={styles.input}
                  placeholder="Email address"
                  value={fpEmail}
                  onChangeText={setFpEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  placeholderTextColor="#999"
                />
                <TouchableOpacity style={styles.button} onPress={handleSendOtp} disabled={fpLoading}>
                  {fpLoading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Send OTP</Text>}
                </TouchableOpacity>
              </>
            )}

            {fpStep === 2 && (
              <>
                <TextInput
                  style={styles.input}
                  placeholder="Enter 6-digit OTP"
                  value={fpOtp}
                  onChangeText={setFpOtp}
                  keyboardType="number-pad"
                  maxLength={6}
                  placeholderTextColor="#999"
                />
                <TouchableOpacity style={styles.button} onPress={handleVerifyOtp} disabled={fpLoading}>
                  {fpLoading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Verify OTP</Text>}
                </TouchableOpacity>
                <TouchableOpacity onPress={handleSendOtp} style={styles.resendBtn}>
                  <Text style={styles.resendText}>Resend OTP</Text>
                </TouchableOpacity>
              </>
            )}

            {fpStep === 3 && (
              <>
                <TextInput
                  style={styles.input}
                  placeholder="New Password"
                  secureTextEntry
                  value={fpNewPassword}
                  onChangeText={setFpNewPassword}
                  placeholderTextColor="#999"
                />
                <TextInput
                  style={styles.input}
                  placeholder="Confirm Password"
                  secureTextEntry
                  value={fpConfirmPassword}
                  onChangeText={setFpConfirmPassword}
                  placeholderTextColor="#999"
                />
                <TouchableOpacity style={styles.button} onPress={handleResetPassword} disabled={fpLoading}>
                  {fpLoading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Reset Password</Text>}
                </TouchableOpacity>
              </>
            )}

            <TouchableOpacity onPress={() => setFpVisible(false)} style={styles.cancelBtn}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  content: { flex: 1, paddingHorizontal: 24, paddingTop: 40, paddingBottom: 20 },
  illustration: { width: 140, height: 120, alignSelf: 'center', marginBottom: 8 },
  logo: { width: 130, height: 60, alignSelf: 'center', marginBottom: 16 },
  title: { fontSize: 26, fontWeight: 'bold', color: '#111', textAlign: 'center', marginBottom: 8 },
  subtitle: { fontSize: 14, color: '#666', textAlign: 'center', marginBottom: 24, lineHeight: 20 },
  label: { fontSize: 14, fontWeight: '600', color: '#222', marginBottom: 6 },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 52,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 12,
    backgroundColor: '#fff',
    paddingHorizontal: 14,
    marginBottom: 16,
    elevation: 1,
  },
  leftIcon: { marginRight: 10 },
  inputField: { flex: 1, fontSize: 15, color: '#333' },
  input: {
    height: 52,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 12,
    paddingHorizontal: 14,
    marginBottom: 16,
    fontSize: 15,
    color: '#333',
  },
  button: {
    backgroundColor: '#29ABE2',
    height: 52,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 4,
    marginBottom: 12,
    elevation: 3,
  },
  buttonText: { color: '#fff', fontSize: 17, fontWeight: 'bold' },
  forgotPassword: { alignSelf: 'flex-end', marginBottom: 20 },
  forgotPasswordText: { color: '#29ABE2', fontSize: 14 },
  signupContainer: { flexDirection: 'row', justifyContent: 'center', marginTop: 4 },
  signupText: { color: '#555', fontSize: 15 },
  signupLink: { color: '#29ABE2', fontSize: 15, fontWeight: '700' },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  modalBox: { backgroundColor: '#fff', borderRadius: 12, padding: 25 },
  modalTitle: { fontSize: 22, fontWeight: 'bold', color: '#343a40', marginBottom: 6 },
  modalSubtitle: { fontSize: 14, color: '#6c757d', marginBottom: 20 },
  resendBtn: { alignItems: 'center', marginTop: 12 },
  resendText: { color: '#29ABE2', fontSize: 14 },
  cancelBtn: { alignItems: 'center', marginTop: 14 },
  cancelText: { color: '#999', fontSize: 14 },
});