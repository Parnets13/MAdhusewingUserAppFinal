import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Switch } from 'react-native';
import { Calendar } from 'react-native-calendars';
import Icon from 'react-native-vector-icons/Ionicons';

const CalendarScreen = () => {
  const [selectedDate, setSelectedDate] = useState('2025-02-18');
  const [isWorking, setIsWorking] = useState(true);
  const [jobAlerts, setJobAlerts] = useState({
    '09:00 AM': true,
    '10:00 AM': true,
    '11:00 AM': true,
    '12:00 PM': true,
  });

  const toggleJobAlert = (time) => {
    setJobAlerts((prev) => ({ ...prev, [time]: !prev[time] }));
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Icon name="arrow-back" size={24} color="#fff" />
        <Text style={styles.headerText}>Calendar</Text>
      </View>
      <Calendar
        current={selectedDate}
        onDayPress={(day) => setSelectedDate(day.dateString)}
        markedDates={{
          [selectedDate]: { selected: true, selectedColor: 'blue' },
          '2025-02-23': { selected: true, selectedColor: 'red' },
        }}
      />
      <View style={styles.infoBox}>
        <Text style={styles.dateText}>February 18, 2025</Text>
        <View style={styles.workingRow}>
          <Text style={styles.workingText}>Working</Text>
          <Icon name="checkmark-circle" size={20} color="green" />
        </View>
      </View>
      <ScrollView style={styles.alertList}>
        <Text style={styles.alertHeader}>Marks Job Alert On/Off</Text>
        {Object.keys(jobAlerts).map((time, index) => (
          <View key={index} style={styles.alertItem}>
            <Text style={styles.alertText}>{time}</Text>
            <Switch value={jobAlerts[time]} onValueChange={() => toggleJobAlert(time)} />
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', backgroundColor: '#25a1d6', padding: 15, alignItems: 'center' },
  headerText: { fontSize: 18, color: '#fff', marginLeft: 10, fontWeight: 'bold' },
  infoBox: { padding: 15, backgroundColor: '#25a1d6', margin: 10, borderRadius: 8 },
  dateText: { fontSize: 16, fontWeight: 'bold' },
  workingRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 5 },
  workingText: { fontSize: 16 },
  alertList: { margin: 10 },
  alertHeader: { fontSize: 16, fontWeight: 'bold', marginBottom: 10 },
  alertItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 10, borderBottomWidth: 1, borderBottomColor: '#25a1d6' },
  alertText: { fontSize: 16 },
});

export default CalendarScreen;
