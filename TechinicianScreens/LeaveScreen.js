import React, { useState } from "react";
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert } from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";

const LeaveScreen = () => {
  const [name, setName] = useState("");
  const [days, setDays] = useState("");
  const [fromDate, setFromDate] = useState(new Date());
  const [toDate, setToDate] = useState(new Date());
  const [reason, setReason] = useState("");
  const [showFromDate, setShowFromDate] = useState(false);
  const [showToDate, setShowToDate] = useState(false);

  const handleSubmit = () => {
    console.log({
      name,
      days,
      fromDate: fromDate.toDateString(),
      toDate: toDate.toDateString(),
      reason,
    });
    Alert.alert("Leave request submitted!");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Leave Request</Text>
      
      <Text style={styles.label}>Your Name</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter your name"
        value={name}
        onChangeText={setName}
      />

      <Text style={styles.label}>Number of Days</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter leave days"
        keyboardType="numeric"
        value={days}
        onChangeText={setDays}
      />

      <Text style={styles.label}>From Date</Text>
      <TouchableOpacity
        onPress={() => setShowFromDate(true)}
        style={styles.datePicker}
      >
        <Text style={styles.dateText}>{fromDate.toDateString()}</Text>
      </TouchableOpacity>
      {showFromDate && (
        <DateTimePicker
          value={fromDate}
          mode="date"
          display="default"
          onChange={(event, selectedDate) => {
            setShowFromDate(false);
            if (selectedDate) setFromDate(selectedDate);
          }}
        />
      )}

      <Text style={styles.label}>To Date</Text>
      <TouchableOpacity
        onPress={() => setShowToDate(true)}
        style={styles.datePicker}
      >
        <Text style={styles.dateText}>{toDate.toDateString()}</Text>
      </TouchableOpacity>
      {showToDate && (
        <DateTimePicker
          value={toDate}
          mode="date"
          display="default"
          onChange={(event, selectedDate) => {
            setShowToDate(false);
            if (selectedDate) setToDate(selectedDate);
          }}
        />
      )}

      <Text style={styles.label}>Reason</Text>
      <TextInput
        style={[styles.input, styles.reasonInput]}
        placeholder="Enter reason for leave"
        multiline
        value={reason}
        onChangeText={setReason}
      />

      <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
        <Text style={styles.submitText}>Submit Request</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#E5F1FF", // Light gradient background
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 30,
    color: "#25a1d6", // Darker blue color
  },
  label: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 8,
    color: "#333",
  },
  input: {
    borderWidth: 1,
    borderColor: "#B1C8D3",
    padding: 15,
    borderRadius: 12,
    marginBottom: 20,
    fontSize: 16,
    color: "#333",
    backgroundColor: "#FFF",
    shadowColor: "#A9A9A9", // Subtle shadow effect
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
  },
  datePicker: {
    borderWidth: 1,
    borderColor: "#B1C8D3",
    padding: 15,
    borderRadius: 12,
    marginBottom: 20,
    backgroundColor: "#FFF",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#A9A9A9",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
  },
  dateText: {
    fontSize: 16,
    color: "#003366",
  },
  reasonInput: {
    height: 80,
    textAlignVertical: "top", // To align text at the top
    backgroundColor: "#f9f9f9",
  },
  submitButton: {
    backgroundColor: "#25a1d6", // Dark blue background
    padding: 18,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 15,
    shadowColor: "#003366",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
  submitText: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "bold",
  },
});

export default LeaveScreen;
