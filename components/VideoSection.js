import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Video from 'react-native-video';

const App = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Video Player</Text>
      <Text style={styles.subheading}>Controls are enabled, but no video is loaded.</Text>
      
      <View style={styles.videoContainer}>
        <Video
          source={{ uri: '' }}  // No actual video
          style={styles.videoPlayer}
          controls={true}  // Enables video controls
          resizeMode="cover"
          repeat={false}
          paused={true}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#EFFBFF',  // Light background
    paddingHorizontal: 20,
  },
  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  subheading: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center', 
    marginBottom:12,
  },
  videoContainer: {
    width: '98%',
    backgroundColor: '#000', // Black background for contrast
    borderRadius: 10,
    overflow: 'hidden',
    elevation: 3, // Adds a slight shadow effect
  },
  videoPlayer: {
    height: 200,
    width: '100%',
  },
});

export default App;
