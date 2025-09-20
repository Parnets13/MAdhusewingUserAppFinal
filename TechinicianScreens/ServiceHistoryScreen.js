import React from 'react';
import { View, StyleSheet } from 'react-native';
import { List, Divider } from 'react-native-paper';

const ServiceHistoryScreen = () => {
  const history = [
    { id: '1', title: 'AC Repair', date: '2023-10-01' },
    { id: '2', title: 'Plumbing Fix', date: '2023-09-25' },
    { id: '3', title: 'Electrical Wiring', date: '2023-09-20' },
  ];

  return (
    <View style={styles.container}>
      <List.Section>
        <List.Subheader>Service History</List.Subheader>
        {history.map((item) => (
          <List.Item
            key={item.id}
            title={item.title}
            description={item.date}
            left={() => <List.Icon icon="history" />}
          />
        ))}
      </List.Section>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
});

export default ServiceHistoryScreen;