// src/screens/CaretakerDetailScreen.js
import React from 'react';
import { ScrollView, StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { COLORS } from '../utils/constants';

const CaretakerDetailScreen = ({ navigation, route }) => {
  const { caretaker } = route.params || {};

  if (!caretaker) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>No caretaker data available</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.name}>{caretaker.name}</Text>
        <Text style={styles.specialty}>{caretaker.specialty}</Text>
      </View>

      <View style={styles.detailsCard}>
        <Text style={styles.sectionTitle}>About</Text>
        <Text style={styles.description}>{caretaker.description || 'No description available'}</Text>

        <Text style={styles.sectionTitle}>Experience</Text>
        <Text style={styles.detailText}>{caretaker.experience || 'Not specified'}</Text>

        <Text style={styles.sectionTitle}>Hourly Rate</Text>
        <Text style={styles.price}>${caretaker.rate || 'N/A'}/hour</Text>

        <Text style={styles.sectionTitle}>Availability</Text>
        <Text style={styles.detailText}>{caretaker.availability || 'Flexible'}</Text>
      </View>

      <TouchableOpacity 
        style={styles.bookButton}
        onPress={() => navigation.navigate('Booking', { caretaker })}
      >
        <Text style={styles.bookButtonText}>Book Now</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.light,
  },
  header: {
    backgroundColor: COLORS.primary,
    padding: 20,
    alignItems: 'center',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.white,
    marginBottom: 5,
  },
  specialty: {
    fontSize: 16,
    color: COLORS.white,
    opacity: 0.9,
  },
  detailsCard: {
    backgroundColor: COLORS.white,
    margin: 15,
    padding: 20,
    borderRadius: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.dark,
    marginTop: 15,
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: COLORS.gray,
    lineHeight: 20,
  },
  detailText: {
    fontSize: 16,
    color: COLORS.dark,
    marginBottom: 10,
  },
  price: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: 10,
  },
  bookButton: {
    backgroundColor: COLORS.primary,
    margin: 15,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  bookButtonText: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
  errorText: {
    fontSize: 16,
    color: COLORS.gray,
    textAlign: 'center',
    marginTop: 50,
  },
});

export default CaretakerDetailScreen;