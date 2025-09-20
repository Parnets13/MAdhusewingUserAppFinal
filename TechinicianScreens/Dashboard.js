import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import ServiceCard from '../components/ServiceCard';

const DashboardScreen = ({ navigation }) => {
  const [requests, setRequests] = useState([
    { id: '1', title: 'Fix Motor Issue', status: 'Pending' },
    { id: '2', title: 'Oil Change', status: 'Pending' },
    { id: '3', title: 'Replace Needle', status: 'Pending' },
  ]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📋 Service Requests</Text>
      <FlatList
        data={requests}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ServiceCard 
            request={item} 
            onPress={() => navigation.navigate('RequestDetails', { request: item })} 
          />
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#F2F2F2' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, color: '#333', textAlign: 'center' },
});

export default DashboardScreen;
