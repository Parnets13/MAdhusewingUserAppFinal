import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Image, Linking } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import SwipeButton from 'rn-swipe-button';
import { useNavigation } from '@react-navigation/native';

const DetailingPage = () => {
  const [userDetailsExpanded, setUserDetailsExpanded] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [isModalVisible, setModalVisible] = useState(false);

  const navigation = useNavigation();

  const toggleUserDetails = () => {
    setUserDetailsExpanded(!userDetailsExpanded);
  };

  const handleCall = () => {
    const phoneNumber = '+123456789'; // Replace with the user's actual number
    Linking.openURL(`tel:${phoneNumber}`);
  };

  const handleSupport = () => {
    const email = 'support@company.com'; // Replace with your support email
    const subject = 'Need Help';
    const body = 'Please describe your issue here.';
    Linking.openURL(`mailto:${email}?subject=${subject}&body=${body}`);
  };

  const toggleModal = () => setModalVisible(!isModalVisible);

  const renderSwipeToResume = () => (
    <View style={styles.resumePlaceholder}>
      <SwipeButton
        height={50}
        width={250}
        title="Swipe to Resume"
        onSwipeSuccess={() => navigation.navigate('WorkPage')}
        railBackgroundColor="#E0E0E0"
        thumbIcon={<Image source={require('../assets/Images/Cat1.jpg')} style={styles.swipeButtonImage} />}
        railFillBackgroundColor="#25a1d6"
        thumbIconBackgroundColor="#004D40"
      />
    </View>
  );

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>In Progress</Text>
      <TouchableOpacity style={styles.statusButton}>
        <Text style={styles.statusButtonText}>Under Process</Text>
      </TouchableOpacity>

      {/* User Details Section */}
      <TouchableOpacity style={styles.expandableSection} onPress={toggleUserDetails}>
        <Text style={styles.expandableHeader}>User Details</Text>
        <Ionicons name={userDetailsExpanded ? "chevron-down" : "chevron-forward"} size={24} color="#333" />
      </TouchableOpacity>

      {userDetailsExpanded && (
        <View style={styles.userDetailsContainer}>
          <Image source={require('../assets/Images/Testiminials.jpeg')} style={styles.userAvatar} />
          <View style={styles.detailsContent}>
            <View style={styles.detailRow}>
              <Ionicons name="person" size={22} color="#00796B" style={styles.detailIcon} />
              <Text style={styles.detailsText}>Kiran Kumar</Text>
            </View>
            <View style={styles.detailRow}>
              <Ionicons name="call" size={22} color="#00796B" style={styles.detailIcon} />
              <Text style={styles.detailsText}>+123456789</Text>
            </View>
            <View style={styles.detailRow}>
              <Ionicons name="mail" size={22} color="#00796B" style={styles.detailIcon} />
              <Text style={styles.detailsText}>Kirankumar@gmail.com</Text>
            </View>
          </View>
        </View>
      )}

      {/* Service Details Section */}
      <TouchableOpacity style={styles.expandableSection}>
        <Text style={styles.expandableHeader}>Service Details</Text>
        <Ionicons name="chevron-forward" size={24} color="#333" />
      </TouchableOpacity>

      <View style={styles.progressContainer}>
        <Text style={styles.progressTitle}>Working Progress</Text>
        <View style={styles.progressStepsContainer}>
          {['Job Assigned', 'Service Started', 'Service In Progress', 'Job Completed'].map((step, index) => (
            <View key={index} style={styles.stepContainer}>
              <View style={styles.stepWrapper}>
                <View style={[styles.step, currentStep === index + 1 && styles.activeStep]}>
                  <Ionicons
                    name={currentStep > index ? "checkmark-circle" : "ellipse-outline"}
                    size={28}
                    color={currentStep > index ? "#4CAF50" : "#B0BEC5"}
                    style={styles.icon}
                  />
                  <Text style={[styles.stepText, currentStep === index + 1 && styles.activeStepText]}>{step}</Text>
                </View>
                {index < 3 && <View style={styles.progressBar} />} 
              </View>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.bottomButtons}>
        {/* Contact Button */}
        <TouchableOpacity style={styles.iconButton} onPress={handleCall}>
          <FontAwesome name="phone" size={22} color="#000" />
          <Text style={styles.iconButtonText}>Contact</Text>
        </TouchableOpacity>

        {/* Help Button */}
        <TouchableOpacity style={styles.iconButton} onPress={toggleModal}>
          <Ionicons name="help-circle" size={22} color="#000" />
          <Text style={styles.iconButtonText}>Help</Text>
        </TouchableOpacity>
      </View>

      {/* Modal for Help */}
      {isModalVisible && (
        <View style={styles.modal}>
          <Text style={styles.modalText}>How can we help you today?</Text>
          <TouchableOpacity onPress={handleSupport}>
            <Text style={styles.modalText}>Email Support</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={toggleModal}>
            <Text style={styles.closeModal}>Close</Text>
          </TouchableOpacity>
        </View>
      )}

      {renderSwipeToResume()}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: '#F5F5F5', padding: 20 },
  header: { fontSize: 28, fontWeight: 'bold', color: '#333', marginBottom: 20 },
  statusButton: {
    backgroundColor: '#4CAF50',
    paddingVertical: 10,
    borderRadius: 12,
    marginBottom: 20,
    alignItems: 'center',
  },
  statusButtonText: { fontSize: 18, color: '#FFF', fontWeight: '600' },
  expandableSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#B0BEC5',
    marginBottom: 10,
  },
  expandableHeader: { fontSize: 18, fontWeight: '600', color: '#333' },
  userDetailsContainer: {
    backgroundColor: '#E3F2FD',
    padding: 15,
    borderRadius: 10,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  userAvatar: { width: 60, height: 60, borderRadius: 30, marginRight: 15 },
  detailsContent: { flex: 1 },
  detailRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  detailIcon: { marginRight: 10 },
  detailsText: { fontSize: 18, color: '#00796B', fontWeight: 'bold' },
  progressContainer: {
    backgroundColor: '#FAFAFA',
    padding: 20,
    borderRadius: 10,
    marginBottom: 25,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  progressTitle: { fontSize: 22, fontWeight: 'bold', color: '#333', marginBottom: 12 },
  progressStepsContainer: { paddingLeft: 20 },
  stepContainer: { marginBottom: 20, alignItems: 'center' },
  stepWrapper: { flexDirection: 'column', alignItems: 'center', width: '100%' },
  step: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 10,
    backgroundColor: '#E3F2FD',
    width: '90%',
    justifyContent: 'center',
    marginBottom: 5,
  },
  activeStep: { backgroundColor: '#B3E5FC', borderWidth: 2, borderColor: '#0288D1' },
  activeStepText: { color: '#0288D1', fontWeight: 'bold' },
  icon: { marginRight: 15 },
  stepText: { fontSize: 18, color: '#333', fontWeight: 'bold' },
  progressBar: { width: 3, height: 40, backgroundColor: '#25a1d6', marginTop: 5 },
  bottomButtons: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    marginVertical: 20,
  },
  iconButton: {
    alignItems: 'center',
  },
  iconButtonText: {
    fontSize: 14,
    marginTop: 5,
    color: '#00796B',
  },
  swipeButtonImage: { width: 40, height: 40, borderRadius: 50 },
  modal: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalText: { fontSize: 20, color: '#FFF', padding: 20 },
  closeModal: {
    fontSize: 18,
    color: '#0288D1',
    marginTop: 20,
  },
});

export default DetailingPage;
