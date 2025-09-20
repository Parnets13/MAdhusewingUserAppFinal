import React from 'react';
import { ScrollView, View, StyleSheet, StatusBar } from 'react-native';
import { Appbar, useTheme } from 'react-native-paper';
import SummaryCards from '../TechinicianComponents/SummaryCards';
import Charts from '../TechinicianComponents/Charts';
import RecentActivities from '../TechinicianComponents/RecentActivities';
import QuickActions from '../TechinicianComponents/QuickActions';
// import SearchFilters from '../TechinicianComponents/SearchFilters';

const Home = ({ navigation }) => {
  const { colors } = useTheme();
  const technicianName = "Kiran Kumar";

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f0f4f8" />
      <Appbar.Header style={styles.appBar}>
        <Appbar.Content
          title={`Hi, ${technicianName}`}
          titleStyle={styles.appBarTitle}
        />
        <Appbar.Action icon="bell" onPress={() => navigation.navigate('NotificationScreen')}
 color="#fff" />
      </Appbar.Header>
      <ScrollView contentContainerStyle={styles.scrollViewContent}>
        {/* <SearchFilters /> */}
        <SummaryCards />
        <Charts />
        <RecentActivities navigation={RecentActivities} />
        <QuickActions navigation={QuickActions} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4f8', 
  },
  appBar: {
    backgroundColor: '#25a1d6', 
    elevation: 4,
  },
  appBarTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  scrollViewContent: {
    padding: 16,
  },
});

export default Home;
