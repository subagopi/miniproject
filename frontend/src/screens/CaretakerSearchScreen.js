// src/screens/CaretakerSearchScreen.js
import React, { useState } from 'react';
import { 
  ScrollView, 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  TouchableOpacity,
  FlatList 
} from 'react-native';
import { COLORS } from '../utils/constants';

const CaretakerSearchScreen = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [caretakers, setCaretakers] = useState([
    {
      id: '1',
      name: 'Dr. Sarah Johnson',
      specialty: 'Elderly Care',
      experience: '5 years',
      rate: 25,
      rating: 4.8,
      availability: 'Full Time'
    },
    {
      id: '2',
      name: 'Mike Chen',
      specialty: 'Special Needs',
      experience: '3 years',
      rate: 20,
      rating: 4.6,
      availability: 'Part Time'
    },
    {
      id: '3',
      name: 'Emily Davis',
      specialty: 'Post-Surgery Care',
      experience: '7 years',
      rate: 30,
      rating: 4.9,
      availability: 'Full Time'
    }
  ]);

  const filteredCaretakers = caretakers.filter(caretaker =>
    caretaker.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    caretaker.specialty.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderCaretakerItem = ({ item }) => (
    <TouchableOpacity
      style={styles.caretakerCard}
      onPress={() => navigation.navigate('CaretakerDetail', { caretaker: item })}
    >
      <View style={styles.caretakerHeader}>
        <Text style={styles.caretakerName}>{item.name}</Text>
        <Text style={styles.caretakerRate}>${item.rate}/hr</Text>
      </View>
      <Text style={styles.caretakerSpecialty}>{item.specialty}</Text>
      <View style={styles.caretakerDetails}>
        <Text style={styles.caretakerDetail}>⭐ {item.rating}</Text>
        <Text style={styles.caretakerDetail}>📅 {item.experience}</Text>
        <Text style={styles.caretakerDetail}>🕒 {item.availability}</Text>
      </View>
      <TouchableOpacity
        style={styles.viewDetailsButton}
        onPress={() => navigation.navigate('CaretakerDetail', { caretaker: item })}
      >
        <Text style={styles.viewDetailsText}>View Details</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search caretakers by name or specialty..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {/* Results */}
      <FlatList
        data={filteredCaretakers}
        renderItem={renderCaretakerItem}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No caretakers found</Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.light,
  },
  searchContainer: {
    padding: 15,
    backgroundColor: COLORS.white,
  },
  searchInput: {
    backgroundColor: COLORS.light,
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.gray,
    fontSize: 16,
  },
  listContainer: {
    padding: 15,
  },
  caretakerCard: {
    backgroundColor: COLORS.white,
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  caretakerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  },
  caretakerName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.dark,
  },
  caretakerRate: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  caretakerSpecialty: {
    fontSize: 14,
    color: COLORS.gray,
    marginBottom: 10,
  },
  caretakerDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  caretakerDetail: {
    fontSize: 12,
    color: COLORS.gray,
  },
  viewDetailsButton: {
    backgroundColor: COLORS.primary,
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  viewDetailsText: {
    color: COLORS.white,
    fontWeight: 'bold',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 50,
  },
  emptyText: {
    fontSize: 16,
    color: COLORS.gray,
  },
});

export default CaretakerSearchScreen;