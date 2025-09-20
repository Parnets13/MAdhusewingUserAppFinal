import React from "react";
import { View, Dimensions, StyleSheet } from "react-native";
import { PieChart } from "react-native-chart-kit";

const screenWidth = Dimensions.get("window").width;

const Charts = () => {
  const pieChartData = [
    { name: "Completed", population: 40, color: "#4CAF50", legendFontColor: "#000", legendFontSize: 14 },
    { name: "Pending", population: 30, color: "#FFC107", legendFontColor: "#000", legendFontSize: 14 },
    { name: "Rejected", population: 20, color: "#F44336", legendFontColor: "#000", legendFontSize: 14 },
    { name: "In Progress", population: 10, color: "#2196F3", legendFontColor: "#000", legendFontSize: 14 },
  ];

  return (
    <View style={styles.container}>
      <PieChart
        data={pieChartData}
        width={screenWidth - 32}
        height={220}
        chartConfig={{
          backgroundColor: "#ffffff",
          backgroundGradientFrom: "#ffffff",
          backgroundGradientTo: "#ffffff",
          color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`, 
        }}
        accessor="population"
        backgroundColor="transparent"
        paddingLeft="15"
        absolute
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
});

export default Charts;
