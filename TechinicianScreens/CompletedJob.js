import React from 'react';
import { View, Text, StyleSheet, ScrollView, Animated } from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

const CompletedJobPage = () => {
  const fadeAnim = new Animated.Value(0);

  React.useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <ScrollView style={styles.container}>
      <Animated.View style={[styles.header, { opacity: fadeAnim }]}> 
        <Text style={styles.headerText}>Completed Job Details</Text>
      </Animated.View>
      
      <Animated.View style={[styles.card, { opacity: fadeAnim }]}>
        <Text style={styles.sectionTitle}>Customer Details</Text>
        <Text style={styles.name}>Kiran Kumar</Text>
        <Text style={styles.date}><FontAwesome name="calendar" size={16} color="#666" /> 21-01-2025, 17:39</Text>
      </Animated.View>

      <Animated.View style={[styles.card, { opacity: fadeAnim }]}>
        <Text style={styles.sectionTitle}>Job Information</Text>
        <View style={styles.row}>
          <Text style={styles.label}> <FontAwesome name="map-marker" size={16} color="#4CAF50" /> Location:</Text>
          <Text style={styles.value}>Parnets Software India PVT LTD</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}><FontAwesome name="clock-o" size={16} color="#FF9800" /> Job Start:</Text>
          <Text style={styles.value}>12-12-2024, 09:45</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}><FontAwesome name="clock-o" size={16} color="#FF9800" /> Job End:</Text>
          <Text style={styles.value}>21-01-2025, 17:39</Text>
        </View>
      </Animated.View>

      <Animated.View style={[styles.card, { opacity: fadeAnim }]}>
        <Text style={styles.sectionTitle}>Summary</Text>
        <View style={styles.row}>
          <Text style={styles.label}><FontAwesome name="money" size={16} color="#E91E63" /> Service Amount:</Text>
          <Text style={styles.amount}>₹179</Text>
        </View>
      </Animated.View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f0f5',
  },
  header: {
    backgroundColor: '#25a1d6',
    paddingVertical: 25,
    alignItems: 'center',
    elevation: 5,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  headerText: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
  },
  card: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    margin: 15,
    padding: 20,
    borderRadius: 15,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 5,
  },
  date: {
    fontSize: 16,
    color: '#666',
    marginTop: 5,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#444',
  },
  value: {
    fontSize: 16,
    color: '#666',
  },
  amount: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#E91E63',
  },
});

export default CompletedJobPage;
