import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const BankDetailScreen = () => {
  const [bankName, setBankName] = useState('');
  const [holderName, setHolderName] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [confirmAccountNumber, setConfirmAccountNumber] = useState('');
  const [ifscCode, setIfscCode] = useState('');
  const [branchName, setBranchName] = useState('');

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Icon name="arrow-back" size={24} color="#fff" />
        <Text style={styles.headerText}>Bank details update</Text>
      </View>

      {/* <View style={styles.profileContainer}>
        <Image source={{ uri: 'https://via.placeholder.com/100' }} style={styles.profileImage} />
        <Icon name="edit" size={20} color="#000" style={styles.editIcon} />
      </View> */}

      <View style={styles.formContainer}>
        <InputField label="Bank Name" value={bankName} onChangeText={setBankName} />
        <InputField label="Account Holder Name" value={holderName} onChangeText={setHolderName} />
        <InputField label="Account Number" value={accountNumber} onChangeText={setAccountNumber} keyboardType="numeric" />
        <InputField label="Confirm Account Number" value={confirmAccountNumber} onChangeText={setConfirmAccountNumber} keyboardType="numeric" />
        <InputField label="IFSC CODE" value={ifscCode} onChangeText={setIfscCode} />
        <InputField label="Branch Name" value={branchName} onChangeText={setBranchName} />

        <TouchableOpacity style={styles.submitButton}>
          <Text style={styles.submitText}>Submit</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const InputField = ({ label, value, onChangeText, keyboardType }) => (
  <View style={styles.inputContainer}>
    <Text style={styles.label}>{label}</Text>
    <TextInput
      style={styles.input}
      value={value}
      onChangeText={onChangeText}
      keyboardType={keyboardType}
      placeholder={label}
      placeholderTextColor="#999"
    />
  </View>
);
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#25a1d6', padding: 15 },
  headerText: { fontSize: 18, color: '#fff', marginLeft: 10, fontWeight: 'bold' },
  profileContainer: { alignItems: 'center', marginVertical: 15 },
  profileImage: { width: 100, height: 100, borderRadius: 50, backgroundColor: '#ddd' },
  editIcon: { position: 'absolute', right: 5, bottom: 5 },
  formContainer: { padding: 20 },
  inputContainer: { marginBottom: 15 },
  label: { fontSize: 16, fontWeight: 'bold' },
  input: { borderWidth: 1, borderColor: '#ddd', padding: 10, borderRadius: 5, fontSize: 16, backgroundColor: '#f9f9f9' },
  submitButton: { backgroundColor: '#25a1d6', padding: 15, borderRadius: 8, alignItems: 'center', marginTop: 10 },
  submitText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
});

export default BankDetailScreen;
