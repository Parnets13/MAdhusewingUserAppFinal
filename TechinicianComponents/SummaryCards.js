import React, { useEffect, useRef } from "react";
import { View, StyleSheet, Animated, TouchableOpacity } from "react-native";
import { Card, Text } from "react-native-paper";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { useNavigation } from "@react-navigation/native";

const SummaryCards = () => {
  const navigation = useNavigation();

  const summaryData = [
    { title: "Service Requests", details: ["Pending: 10"], color: "#FFC107", icon: "clipboard-list", navigateTo: "Jobs" },
    { title: "Total Revenue", details: ["$5,000"], color: "#2196F3", icon: "cash-multiple", navigateTo: "Revenue" },
    { title: "Technician Performance", details: ["Jobs/Day: 4"], color: "#4CAF50", icon: "wrench",navigateTo: "PerformancePage" },
    { title: "Customer Ratings", details: ["4.5/5 (100 reviews)"], color: "#9C27B0", icon: "star-circle", navigateTo: "Reviews", isInStack: true },
  ];

  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      {summaryData.map((item, index) => (
        <TouchableOpacity
  key={index}
  style={styles.cardWrapper}
  onPress={() => {
    if (item.title === "Technician Performance") {
      navigation.navigate("PerformancePage");
    } else if (item.isInStack) {
      navigation.navigate("Reviews");
    } else if (item.navigateTo) {
      navigation.navigate("HomeTabNavigator", { screen: item.navigateTo });
    }
  }}
>
          <Card style={[styles.card, { borderColor: item.color }]}>
            <Card.Content style={styles.content}>
              <View style={[styles.iconContainer, { backgroundColor: item.color }]}>
                <Icon name={item.icon} size={24} color="#fff" />
              </View>
              <View style={styles.textContainer}>
                <Text style={[styles.title, { color: item.color }]}>{item.title}</Text>
                {item.details.map((detail, i) => (
                  <Text key={i} style={styles.detail}>{detail}</Text>
                ))}
              </View>
            </Card.Content>
          </Card>
        </TouchableOpacity>
      ))}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    padding: 10,
    backgroundColor: "#f7f9fc",
  },
  cardWrapper: {
    width: "48%",
    marginBottom: 12,
  },
  card: {
    borderRadius: 14,
    borderWidth: 2,
    backgroundColor: "#FFF",
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    paddingVertical: 12,
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 14,
    fontWeight: "bold",
  },
  detail: {
    fontSize: 12,
    color: "#444",
  },
});

export default SummaryCards;
