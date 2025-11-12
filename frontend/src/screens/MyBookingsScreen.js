// src/screens/MyBookingsScreen.js
import React, { useEffect, useState, useContext } from 'react';
import { View, Text, ScrollView, ActivityIndicator, StyleSheet } from 'react-native';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { COLORS } from '../utils/constants';

const MyBookingsScreen = () => {
  const { user } = useContext(AuthContext);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBookings = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/bookings/user/${user._id}`);
      setBookings(res.data);
    } catch (error) {
      console.error('Error fetching bookings:', error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?._id) {
      fetchBookings();
    }
  }, [user]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text>Loading your bookings...</Text>
      </View>
    );
  }

  if (bookings.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.noBookingText}>No bookings found 🥺</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>My Bookings</Text>
      {bookings.map((booking) => (
        <View key={booking._id} style={styles.card}>
          <Text style={styles.serviceName}>{booking.serviceName}</Text>
          <Text style={styles.detail}>Price: ₹{booking.price}</Text>
          <Text style={styles.detail}>Description: {booking.description}</Text>
          <Text style={styles.detail}>Date: {new Date(booking.date).toLocaleDateString()}</Text>
          <Text style={styles.detail}>Time: {booking.time}</Text>
          <Text style={styles.status}>Status: {booking.status || 'Pending'}</Text>
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 15,
    backgroundColor: '#f8f8f8',
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: 10,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  serviceName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.dark,
  },
  detail: {
    fontSize: 14,
    marginTop: 5,
  },
  status: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 8,
    color: COLORS.primary,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 100,
  },
  noBookingText: {
    fontSize: 16,
    color: COLORS.gray,
  },
});

export default MyBookingsScreen;
