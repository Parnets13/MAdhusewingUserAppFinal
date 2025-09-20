import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal, Alert, ScrollView } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

const JobAcceptancePage = () => {
  const [isModalVisible, setModalVisible] = useState(false);
  const [jobStatus, setJobStatus] = useState('Pending');

  const handleAcceptJob = () => {
    setJobStatus('Accepted');
    setModalVisible(true);
  };

  const handleRejectJob = () => {
    setJobStatus('Rejected');
    setModalVisible(true);
  };

  const handleCloseModal = () => {
    setModalVisible(false);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Job Acceptance/Rejectance</Text>

      {/* Job Details Section */}
      <View style={styles.jobDetailsContainer}>
        <Text style={styles.jobTitle}>Job Title: Service Appointment</Text>
        <Text style={styles.jobDescription}>Description: Customer requires an appointment for service.</Text>
        <Text style={styles.jobDetails}>Location: New York City</Text>
        <Text style={styles.jobDetails}>Scheduled Time: 02/20/2025, 10:00 AM</Text>
      </View>

      {/* Job Status */}
      <View style={styles.jobStatusContainer}>
        <Text style={styles.jobStatusTitle}>Current Status:</Text>
        <Text style={[styles.jobStatus, jobStatus === 'Accepted' ? styles.acceptedStatus : jobStatus === 'Rejected' ? styles.rejectedStatus : styles.pendingStatus]}>
          {jobStatus}
        </Text>
      </View>

      {/* Accept/Reject Buttons */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.acceptButton} onPress={handleAcceptJob}>
          <Ionicons name="checkmark-circle" size={24} color="#FFF" />
          <Text style={styles.buttonText}>Accept Job</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.rejectButton} onPress={handleRejectJob}>
          <Ionicons name="close-circle" size={24} color="#FFF" />
          <Text style={styles.buttonText}>Reject Job</Text>
        </TouchableOpacity>
      </View>

      {/* Confirmation Modal */}
      <Modal
        transparent={true}
        animationType="slide"
        visible={isModalVisible}
        onRequestClose={handleCloseModal}>
        <View style={styles.modalBackground}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalText}>Job {jobStatus}!</Text>
            <TouchableOpacity onPress={handleCloseModal} style={styles.modalButton}>
              <Text style={styles.modalButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: '#F5F5F5', padding: 20 },
  header: { fontSize: 28, fontWeight: 'bold', color: '#333', marginBottom: 20 },
  jobDetailsContainer: { marginBottom: 20 },
  jobTitle: { fontSize: 22, fontWeight: 'bold', color: '#333' },
  jobDescription: { fontSize: 18, color: '#555', marginBottom: 10 },
  jobDetails: { fontSize: 16, color: '#777', marginBottom: 5 },
  jobStatusContainer: { marginBottom: 20 },
  jobStatusTitle: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  jobStatus: { fontSize: 20, fontWeight: 'bold' },
  acceptedStatus: { color: '#4CAF50' },
  rejectedStatus: { color: '#F44336' },
  pendingStatus: { color: '#FF9800' },
  buttonContainer: { flexDirection: 'row', justifyContent: 'space-around', marginTop: 20 },
  acceptButton: {
    backgroundColor: '#4CAF50',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  rejectButton: {
    backgroundColor: '#F44336',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  buttonText: { fontSize: 16, color: '#FFF', marginLeft: 10 },
  modalBackground: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContainer: {
    backgroundColor: '#FFF',
    padding: 30,
    borderRadius: 10,
    alignItems: 'center',
  },
  modalText: { fontSize: 20, fontWeight: 'bold', color: '#333', marginBottom: 20 },
  modalButton: {
    backgroundColor: '#0288D1',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  modalButtonText: { fontSize: 18, color: '#FFF' },
});

export default JobAcceptancePage;
