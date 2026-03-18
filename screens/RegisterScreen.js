import React, { useState } from "react";
import {
  View, Text, TextInput, TouchableOpacity, ScrollView,
  StyleSheet, ActivityIndicator, Alert, KeyboardAvoidingView, Platform
} from "react-native";
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import axios from 'axios';
import AsyncStorage from "@react-native-async-storage/async-storage";

const Field = ({ icon, placeholder, value, onChangeText, keyboardType, secureTextEntry, autoCapitalize }) => {
  const [show, setShow] = useState(false);
  return (
    <View style={styles.inputRow}>
      <View style={styles.iconBox}>
        <MaterialIcons name={icon} size={22} color="#555" />
      </View>
      <TextInput
        style={styles.inputField}
        placeholder={placeholder}
        placeholderTextColor="#bbb"
        value={value}
        onChangeText={onChangeText}
        keyboardType={keyboardType || 'default'}
        autoCapitalize={autoCapitalize || 'sentences'}
        secureTextEntry={secureTextEntry && !show}
      />
      {secureTextEntry && (
        <TouchableOpacity onPress={() => setShow(v => !v)} style={{ paddingHorizontal: 10 }}>
          <MaterialIcons name={show ? "visibility" : "visibility-off"} size={22} color="#aaa" />
        </TouchableOpacity>
      )}
    </View>
  );
};

export default function RegisterScreen({ navigation }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [zip, setZip] = useState("");
  const [country, setCountry] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!name || !email || !phone || !password || !street || !city || !state || !zip || !country) {
      Alert.alert("Error", "All fields are required!");
      return;
    }
    setLoading(true);
    try {
      const response = await axios.post("https://madhusewingmachines.com/api/auth/register", {
        name, email, phone, password,
        address: { street, city, state, zip, country }
      });
      const { token, userId } = response.data;
      if (token && userId) {
        await AsyncStorage.setItem('token', token);
        await AsyncStorage.setItem('userId', userId.toString());
        Alert.alert("Success", "Registration successful!");
        navigation.navigate("LoginPage");
      }
    } catch (error) {
      Alert.alert("Error", error.response?.data?.message || error.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        <Text style={styles.title}>Create Account</Text>
        <Text style={styles.subtitle}>It only takes a minute.</Text>

        {/* Personal Information */}
        <Text style={styles.sectionHeader}>Personal Information</Text>

        <Text style={styles.label}>Name</Text>
        <Field icon="person-outline" placeholder="Enter your name" value={name} onChangeText={setName} />

        <Text style={styles.label}>Email</Text>
        <Field icon="mail-outline" placeholder="Enter your email" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />

        <Text style={styles.label}>Phone</Text>
        <Field icon="phone" placeholder="Enter your phone number" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />

        <Text style={styles.label}>Password</Text>
        <Field icon="lock-outline" placeholder="Enter your password" value={password} onChangeText={setPassword} secureTextEntry autoCapitalize="none" />

        {/* Address Information */}
        <Text style={styles.sectionHeader}>Address Information</Text>

        <Text style={styles.label}>Street Address</Text>
        <Field icon="location-on" placeholder="Enter your street address" value={street} onChangeText={setStreet} />

        <Text style={styles.label}>City</Text>
        <Field icon="map" placeholder="Enter your city" value={city} onChangeText={setCity} />

        <Text style={styles.label}>State</Text>
        <Field icon="flag" placeholder="Enter your state" value={state} onChangeText={setState} />

        <Text style={styles.label}>ZIP Code</Text>
        <Field icon="markunread-mailbox" placeholder="Enter your ZIP code" value={zip} onChangeText={setZip} keyboardType="numeric" />

        <Text style={styles.label}>Country</Text>
        <Field icon="public" placeholder="Enter your country" value={country} onChangeText={setCountry} />

        <TouchableOpacity style={styles.button} onPress={handleRegister} disabled={loading}>
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Create Account</Text>}
        </TouchableOpacity>

        <View style={styles.loginRow}>
          <Text style={styles.loginText}>Already have an account? </Text>
          <TouchableOpacity onPress={() => navigation.navigate("LoginPage")}>
            <Text style={styles.loginLink}>Log in</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  scroll: { paddingHorizontal: 24, paddingTop: 50, paddingBottom: 40 },
  title: { fontSize: 26, fontWeight: 'bold', color: '#111', textAlign: 'center' },
  subtitle: { fontSize: 14, color: '#888', textAlign: 'center', marginTop: 6, marginBottom: 28 },
  sectionHeader: { fontSize: 14, fontWeight: '700', color: '#555', marginBottom: 14, marginTop: 8 },
  label: { fontSize: 14, fontWeight: '600', color: '#222', marginBottom: 6 },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 12,
    backgroundColor: '#fff',
    marginBottom: 16,
    elevation: 1,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 1 },
  },
  iconBox: {
    width: 50,
    height: 52,
    justifyContent: 'center',
    alignItems: 'center',
    borderRightWidth: 1,
    borderRightColor: '#f0f0f0',
  },
  inputField: { flex: 1, height: 52, paddingHorizontal: 12, fontSize: 15, color: '#333' },
  button: {
    backgroundColor: '#29ABE2',
    height: 52,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    elevation: 3,
  },
  buttonText: { color: '#fff', fontSize: 17, fontWeight: 'bold' },
  loginRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 20 },
  loginText: { color: '#666', fontSize: 15 },
  loginLink: { color: '#29ABE2', fontSize: 15, fontWeight: '700' },
});
