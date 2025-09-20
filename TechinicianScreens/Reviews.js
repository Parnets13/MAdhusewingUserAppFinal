import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import LinearGradient from 'react-native-linear-gradient'; // Importing the LinearGradient component

const ReviewsPage = () => {
  return (
    <ScrollView style={styles.container}>
      <LinearGradient
        colors={['#25A1D6', '#1E88B5']} // Gradient colors
        style={styles.ratingSection}
      >
        <Text style={styles.ratingTitle}>Rating</Text>
        <Text style={styles.ratingValue}>5</Text>
        <Text style={styles.ratingText}>Excellent Work</Text>
        <Text style={styles.stars}>★★★★★</Text>
      </LinearGradient>

      <View style={styles.lastRatingsSection}>
        <Text style={styles.sectionTitle}>Last 10 Ratings</Text>
   
        <View style={styles.ratingsContainer}>
          {['5', '5', '5', '5', '5'].map((rating, index) => (
            <Text key={index} style={styles.rating}>{rating}</Text>
          ))}
        </View>
        {/* <Text style={styles.comingSoonText}>0 ratings coming soon</Text> */}
      </View>

      <View style={styles.allRatingsSection}>
        <Text style={styles.sectionTitle}>All Ratings & Comments</Text>
        {[
          { name: 'Kiran Kumar ', text: 'Superb work done!' },
          { name: 'Amit', text: 'Very nice job!' },
          { name: 'ChandraShekar', text: 'Very Good service' }
        ].map((comment, index) => (
          <View key={index} style={styles.comment}>
            {comment.name && <Text style={styles.commentName}>{comment.name}</Text>}
            <Text style={styles.commentText}>{comment.text}</Text>
            {comment.name && <Text style={styles.stars}>★★★★★</Text>}
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  ratingSection: {
    alignItems: 'center',
    borderRadius: 12,
    marginBottom: 20,
    paddingVertical: 24,
    paddingHorizontal: 32,
  },
  ratingTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  ratingValue: {
    fontSize: 64,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 8,
  },
  ratingText: {
    fontSize: 20,
    color: '#fff',
    marginTop: 8,
  },
  stars: {
    fontSize: 28,
    color: '#FFD700',
    marginTop: 8,
  },
  lastRatingsSection: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#333',
  },
  noChangeText: {
    fontSize: 18,
    color: 'gray',
    marginBottom: 10,
  },
  ratingsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    marginBottom: 12,
  },
  rating: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  comingSoonText: {
    fontSize: 16,
    color: 'gray',
    marginTop: 10,
  },
  allRatingsSection: {
    marginBottom: 20,
  },
  comment: {
    marginBottom: 20,
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#f5f5f5',
    borderRadius: 10,
  },
  commentName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  commentText: {
    fontSize: 16,
    color: '#555',
    marginTop: 6,
  },
});

export default ReviewsPage;
