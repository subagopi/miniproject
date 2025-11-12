// src/components/EmergencyButton.js
import React from 'react';
import { TouchableOpacity, Text, StyleSheet, Alert } from 'react-native';
import { COLORS } from '../utils/constants';

const EmergencyButton = () => {
  const handleEmergencyPress = () => {
    Alert.alert(
      'Emergency Support',
      'Calling emergency support...\n\nPhone: 1-800-HELP-NOW',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Call Now', onPress: () => console.log('Emergency call initiated') }
      ]
    );
  };

  return (
    <TouchableOpacity 
      style={styles.button} 
      onPress={handleEmergencyPress}
    >
      <Text style={styles.buttonText}>🚨 EMERGENCY</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: COLORS.error,
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  buttonText: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

// Make sure this is a default export
export default EmergencyButton;