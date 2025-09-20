import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  Linking,
  ActivityIndicator,
} from 'react-native';
import { TabView, SceneMap, TabBar } from 'react-native-tab-view';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { useNavigation } from '@react-navigation/native';
import axios from 'axios';

const API_BASE_URL = 'https://madhu-backend.onrender.com/api/jobs';

const JobsScreen = () => {
  const [index, setIndex] = useState(0);
  const [routes] = useState([
    { key: 'upcoming', title: 'UPCOMING' },
    { key: 'pending', title: 'PENDING' },
    { key: 'completed', title: 'COMPLETED' },
    { key: 'cancelled', title: 'CANCELLED' },
  ]);

  const [upcomingJobs, setUpcomingJobs] = useState([]);
  const [pendingJobs, setPendingJobs] = useState([]);
  const [completedJobs, setCompletedJobs] = useState([]);
  const [cancelledJobs, setCancelledJobs] = useState([]);
  const [loading, setLoading] = useState(false);

  const navigation = useNavigation();

  const fetchJobsByStatus = async (status) => {
    try {
      setLoading(true);
      const res = await axios.get(`${API_BASE_URL}/${status}`);
      switch (status) {
        case 'upcoming':
          setUpcomingJobs(res.data);
          break;
        case 'pending':
          setPendingJobs(res.data);
          break;
        case 'completed':
          setCompletedJobs(res.data);
          break;
        case 'cancelled':
          setCancelledJobs(res.data);
          break;
      }
    } catch (err) {
      console.error(`Error fetching ${status} jobs`, err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobsByStatus(routes[index].key);
  }, [index]);

  const openMaps = (latitude, longitude) => {
    const url = `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;
    Linking.openURL(url);
  };

  const navigateToDetailingPage = (item) => {
    navigation.navigate('DetailingPage', { job: item });
  };

  const navigateToCompletedJobPage = (item) => {
    navigation.navigate('CompletedJobPage', { job: item });
  };

  const navigateToCancelledJobPage = (item) => {
    navigation.navigate('CancelledJobPage', { job: item });
  };

  const renderJobCard = (item, onPress, statusStyle) => (
    <TouchableOpacity onPress={() => onPress(item)}>
      <View style={styles.jobCard}>
        <Text style={styles.customerName}>
          Customer Name : <Text style={styles.boldText}>{item.name}</Text>
        </Text>
        <Text style={styles.jobDetails}>Date : {item.date}</Text>
        {item.time ? <Text style={styles.jobDetails}>Time : {item.time}</Text> : null}
        <Text style={styles.jobDetails}>Services : Sewing Machine Repair</Text>
        <Text style={styles.address}>{item.address}</Text>
        <View style={styles.statusContainer}>
          <Text style={[styles.statusText, statusStyle]}>
            Status : {item.status}
          </Text>
          <TouchableOpacity onPress={() => openMaps(item.latitude, item.longitude)}>
            <FontAwesome name="map-marker" size={20} color="#000" />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderList = (data, onPress, statusStyle) => {
    if (loading) return <ActivityIndicator size="large" color="#25a1d6" style={{ marginTop: 20 }} />;
    return (
      <FlatList
        data={data}
        keyExtractor={(item) => item._id.toString()}
        contentContainerStyle={styles.flatListContainer}
        renderItem={({ item }) => renderJobCard(item, onPress, statusStyle(item))}
      />
    );
  };

  const renderScene = SceneMap({
    upcoming: () => renderList(upcomingJobs, navigateToDetailingPage, item => ({ color: item.statusColor })),
    pending: () => renderList(pendingJobs, navigateToDetailingPage, item => ({ color: item.statusColor })),
    completed: () => renderList(completedJobs, navigateToCompletedJobPage, () => styles.completedStatus),
    cancelled: () => renderList(cancelledJobs, navigateToCancelledJobPage, () => styles.cancelledStatus),
  });

  return (
    <TabView
      navigationState={{ index, routes }}
      renderScene={renderScene}
      onIndexChange={setIndex}
      initialLayout={{ width: Dimensions.get('window').width }}
      renderTabBar={(props) => (
        <TabBar
          {...props}
          indicatorStyle={{ backgroundColor: '#FFF', height: 3 }}
          style={styles.tabBar}
          labelStyle={styles.tabLabel}
          scrollEnabled={true}
          tabStyle={{ width: 'auto', paddingHorizontal: 10 }}
        />
      )}
    />
  );
};

const styles = StyleSheet.create({
  flatListContainer: {
    paddingBottom: 10,
  },
  jobCard: {
    backgroundColor: 'white',
    padding: 10,
    marginVertical: 5,
    marginHorizontal: 10,
    borderRadius: 10,
    elevation: 3,
  },
  customerName: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  boldText: { fontWeight: 'bold', color: '#0033A0' },
  jobDetails: { fontSize: 14, color: '#555', marginTop: 5 },
  address: { fontSize: 14, color: '#777', marginTop: 5 },
  statusContainer: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 5 },
  statusText: { fontSize: 14, fontWeight: 'bold' },
  completedStatus: { fontSize: 14, fontWeight: 'bold', color: 'green' },
  cancelledStatus: { fontSize: 14, fontWeight: 'bold', color: 'red' },
  tabBar: { backgroundColor: '#25a1d6', height: 50 },
  tabLabel: { color: 'white', fontSize: 13, fontWeight: 'bold' },
});

export default JobsScreen;
