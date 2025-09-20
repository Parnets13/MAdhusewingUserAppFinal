import React from "react";
import { View, StyleSheet, FlatList } from "react-native";
import { Card, Text, Divider } from "react-native-paper";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";

const RecentActivities = ({ navigation }) => {
  const activities = [
    { id: "1", title: "Job Assigned: Machine Repair", timestamp: "10:00 AM", icon: "wrench", color: "#4CAF50" },
    { id: "2", title: "New Message from John", timestamp: "09:30 AM", icon: "message-text", color: "#2196F3" },
    { id: "3", title: "System Alert: Server Down", timestamp: "09:00 AM", icon: "alert-circle", color: "#FF5722" },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Recent Activities</Text>
      <FlatList
        data={activities}
        keyExtractor={(item) => item.id}
        nestedScrollEnabled={true} // FIX: Allows smooth scrolling inside another ScrollView
        renderItem={({ item }) => (
          <Card style={styles.card} onPress={() => navigation.navigate("JobDetails")}>
            <View style={styles.cardContent}>
              <View style={[styles.iconContainer, { backgroundColor: item.color }]}>
                <Icon name={item.icon} size={24} color="#fff" />
              </View>
              <View style={styles.textContainer}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.timestamp}>{item.timestamp}</Text>
              </View>
            </View>
          </Card>
        )}
        ItemSeparatorComponent={() => <Divider style={styles.divider} />}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 15,
    backgroundColor: "#f7f9fc",
    flex: 1,
  },
  header: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 12,
  },
  card: {
    borderRadius: 10,
    backgroundColor: "#fff",
    padding: 10,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 3,
    marginBottom: 8,
  },
  cardContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 15,
    fontWeight: "600",
    color: "#222",
  },
  timestamp: {
    fontSize: 12,
    color: "#777",
  },
  divider: {
    height: 1,
    backgroundColor: "#ddd",
    marginVertical: 6,
  },
});

export default RecentActivities;
