import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { LineChart, BarChart } from "react-native-chart-kit";
import { Dimensions } from "react-native";

// Sample data
const earningsData = [
  { day: "Sat", earnings: 10000 },
  { day: "Sun", earnings: 20000 },
  { day: "Mon", earnings: 16000 },
  { day: "Tue", earnings: 25000 },
  { day: "Wed", earnings: 18000 },
  { day: "Thu", earnings: 23000 },
  { day: "Fri", earnings: 15000 },
];

const revenueData = [
  { day: "Sat", revenue: 5000 },
  { day: "Sun", revenue: 7000 },
  { day: "Mon", revenue: 9000 },
  { day: "Tue", revenue: 6000 },
  { day: "Wed", revenue: 14000 },
  { day: "Thu", revenue: 8000 },
  { day: "Fri", revenue: 10000 },
];

const screenWidth = Dimensions.get("window").width;

const TechnicianPerformance = () => {
  return (
    <View style={styles.container}>
      {/* Stats Overview */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Total Earnings</Text>
        <Text style={styles.cardValue}>$76,000</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Total Revenue</Text>
        <Text style={styles.cardValue}>$36,000</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Task Completion</Text>
        <Text style={styles.cardValue}>24</Text>
      </View>

      {/* Earnings Chart */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Total Earnings</Text>
        <LineChart
          data={{
            labels: earningsData.map(item => item.day),
            datasets: [
              {
                data: earningsData.map(item => item.earnings),
              },
            ],
          }}
          width={screenWidth - 30} // Width of the chart
          height={220}
          yAxisLabel="$"
          chartConfig={{
            backgroundColor: "#fff",
            backgroundGradientFrom: "#f0f0f0",
            backgroundGradientTo: "#f0f0f0",
            decimalPlaces: 0,
            color: (opacity = 1) => `rgba(34, 197, 94, ${opacity})`,
            labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
            style: {
              borderRadius: 16,
            },
            propsForDots: {
              r: "6",
              strokeWidth: "2",
              stroke: "#fff",
            },
          }}
          style={styles.chart}
        />
      </View>

      {/* Revenue Chart */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Total Revenue</Text>
        <BarChart
          data={{
            labels: revenueData.map(item => item.day),
            datasets: [
              {
                data: revenueData.map(item => item.revenue),
              },
            ],
          }}
          width={screenWidth - 30}
          height={220}
          chartConfig={{
            backgroundColor: "#fff",
            backgroundGradientFrom: "#f0f0f0",
            backgroundGradientTo: "#f0f0f0",
            decimalPlaces: 0,
            color: (opacity = 1) => `rgba(59, 130, 246, ${opacity})`,
            labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
            style: {
              borderRadius: 16,
            },
            propsForLabels: {
              fontSize: 12,
            },
          }}
          style={styles.chart}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
  },
  card: {
    backgroundColor: "#fff",
    marginBottom: 20,
    padding: 15,
    borderRadius: 10,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 5,
  },
  cardValue: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#000",
  },
  chart: {
    borderRadius: 16,
  },
});

export default TechnicianPerformance;
