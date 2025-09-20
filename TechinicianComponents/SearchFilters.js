import React, { useState } from "react";
import { View, StyleSheet } from "react-native";
import { Searchbar, Menu, Divider, Button } from "react-native-paper";

const SearchFilters = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [visible, setVisible] = useState(false);
  const [filter, setFilter] = useState("All");

  const openMenu = () => setVisible(true);
  const closeMenu = () => setVisible(false);

  const applyFilter = (selectedFilter) => {
    setFilter(selectedFilter);
    closeMenu();
  };

  return (
    <View style={styles.container}>
      <Searchbar
        placeholder="Search requests..."
        placeholderTextColor="#777" // Soft gray placeholder for a modern look
        onChangeText={setSearchQuery}
        value={searchQuery}
        style={styles.searchBar}
        iconColor="#000" // Black search icon
      />
      <View style={styles.filterContainer}>
        <Menu
          visible={visible}
          onDismiss={closeMenu}
          anchor={
            <Button onPress={openMenu} mode="outlined" style={styles.filterButton} textColor="#000">
              Filter: {filter}
            </Button>
          }
        >
          <Menu.Item onPress={() => applyFilter("All")} title="All" titleStyle={styles.menuText} />
          <Divider />
          <Menu.Item onPress={() => applyFilter("Pending")} title="Pending" titleStyle={styles.menuText} />
          <Divider />
          <Menu.Item onPress={() => applyFilter("In Progress")} title="In Progress" titleStyle={styles.menuText} />
          <Divider />
          <Menu.Item onPress={() => applyFilter("Completed")} title="Completed" titleStyle={styles.menuText} />
        </Menu>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 12,
    backgroundColor: "#F5F5F5", // Light Gray background for a clean UI
    borderRadius: 10, // Soft rounded corners
    marginBottom: 10,
  },
  searchBar: {
    backgroundColor: "#FFFFFF", // White search bar
    borderWidth: 1,
    borderColor: "#000", // Black border
    borderRadius: 8,
    elevation: 2, // Soft shadow effect
  },
  filterContainer: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 5,
  },
  filterButton: {
    width: 150,
    backgroundColor: "#FFFFFF",
    borderColor: "#000",
    borderWidth: 1,
    borderRadius: 6,
    elevation: 2, // Slight shadow for depth
  },
  menuText: {
    color: "#000",
    fontWeight: "500",
  },
});

export default SearchFilters;
