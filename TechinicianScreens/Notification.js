import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';

const NotificationPage = () => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Sewing Machine Notifications</Text>
      </View>
      <View style={styles.content}>
        {notifications.map((notification, index) => (
          <View key={index} style={styles.notification}>
            <View style={styles.statusContainer}>
              <Icon 
                name={notification.machineStatus === 'Resolved' ? 'check-circle' : 'exclamation-circle'} 
                size={20} 
                color={notification.machineStatus === 'Resolved' ? 'green' : 'orange'} 
              />
              <Text style={[styles.machineStatus, { color: notification.machineStatus === 'Resolved' ? 'green' : 'orange' }]}>
                {notification.machineStatus}
              </Text>
            </View>
            <Text style={styles.timestamp}>{notification.timestamp}</Text>
            <Text style={styles.issue}>{notification.issue}</Text>
            <Text style={styles.resolvedBy}>
              <Icon name="wrench" size={14} color="#666" /> {notification.resolvedBy}
            </Text>
            <Text style={styles.notes}>
              <Icon name="sticky-note" size={14} color="#666" /> {notification.notes}
            </Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

const notifications = [
  {
    machineStatus: 'Maintenance Required',
    timestamp: '17/02/2025 18:11:04',
    issue: 'Thread Tension Issue',
    resolvedBy: 'Technician Rajesh',
    notes: 'Adjusted thread tension and cleaned machine parts.',
  },
  {
    machineStatus: 'Resolved',
    timestamp: '16/02/2025 10:35:21',
    issue: 'Needle Jammed',
    resolvedBy: 'Technician Sita',
    notes: 'Replaced needle and lubricated the machine.',
  },
  {
    machineStatus: 'Pending',
    timestamp: '15/02/2025 09:22:10',
    issue: 'Bobbin Winding Issue',
    resolvedBy: 'Technician Ajay',
    notes: 'Scheduled maintenance for 18/02/2025.',
  },
  {
    machineStatus: 'Resolved',
    timestamp: '14/02/2025 14:45:00',
    issue: 'Broken Presser Foot',
    resolvedBy: 'Technician Sunita',
    notes: 'Replaced presser foot and tested the machine.',
  },
];

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    backgroundColor: '#3b5998',
    padding: 15,
  },
  headerText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  content: {
    padding: 15,
  },
  notification: {
    marginBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    paddingBottom: 10,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  machineStatus: {
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  timestamp: {
    fontSize: 14,
    color: '#666',
  },
  issue: {
    fontSize: 14,
    color: '#666',
  },
  resolvedBy: {
    fontSize: 14,
    color: '#666',
  },
  notes: {
    fontSize: 14,
    color: '#666',
  },
});

export default NotificationPage;
