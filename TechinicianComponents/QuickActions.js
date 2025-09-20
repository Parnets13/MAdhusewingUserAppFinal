import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Button } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';

const QuickActions = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Button
        mode="contained"
        style={styles.button}
        onPress={() => navigation.navigate('ServiceHistory')}
      >
        View Service History
      </Button>
      <Button
        mode="contained"
        style={styles.button}
        onPress={() => navigation.navigate('DetailingPage')}
      >
        Update Job Status
      </Button>
      <Button
        mode="contained"
        style={styles.button}
        onPress={() => alert('Support Contacted')}
      >
        Contact Support
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 10,
  },
  button: {
    marginVertical: 5,
  },
});

export default QuickActions;
