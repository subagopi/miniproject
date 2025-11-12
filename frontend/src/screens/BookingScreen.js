// // import { useState } from 'react';
// // import {
// //     Alert,
// //     ScrollView,
// //     StyleSheet,
// //     Text,
// //     TextInput,
// //     TouchableOpacity,
// //     View
// // } from 'react-native';
// // import { bookingAPI } from '../services/api';
// // import { COLORS } from '../utils/constants';

// // const BookingScreen = ({ route, navigation }) => {
// //   const { caretaker } = route.params;
// //   const [formData, setFormData] = useState({
// //     serviceType: caretaker.specialization === 'both' ? 'child-care' : caretaker.specialization,
// //     startDate: '',
// //     hours: '',
// //     address: '',
// //     specialRequirements: ''
// //   });
// //   const [loading, setLoading] = useState(false);

// //   const handleChange = (name, value) => {
// //     setFormData(prev => ({ ...prev, [name]: value }));
// //   };

// //   const calculateTotal = () => {
// //     const hours = parseFloat(formData.hours) || 0;
// //     return hours * caretaker.hourlyRate;
// //   };

// //   const handleSubmit = async () => {
// //     const { serviceType, startDate, hours, address } = formData;

// //     if (!startDate || !hours || !address) {
// //       Alert.alert('Error', 'Please fill all required fields');
// //       return;
// //     }

// //     if (parseFloat(hours) <= 0) {
// //       Alert.alert('Error', 'Hours must be greater than 0');
// //       return;
// //     }

// //     setLoading(true);
// //     try {
// //       const bookingData = {
// //         caretakerId: caretaker._id,
// //         serviceType,
// //         startDate: new Date(startDate),
// //         endDate: new Date(new Date(startDate).getTime() + parseFloat(hours) * 60 * 60 * 1000),
// //         hours: parseFloat(hours),
// //         address: { street: address },
// //         specialRequirements: formData.specialRequirements
// //       };

// //       await bookingAPI.create(bookingData);
      
// //       Alert.alert(
// //         'Success',
// //         'Booking created successfully!',
// //         [{ text: 'OK', onPress: () => navigation.navigate('MyBookings') }]
// //       );
// //     } catch (error) {
// //       Alert.alert('Error', error.response?.data?.message || 'Failed to create booking');
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   return (
// //     <ScrollView style={styles.container}>
// //       <View style={styles.header}>
// //         <Text style={styles.title}>Book {caretaker.name}</Text>
// //         <Text style={styles.subtitle}>Fill in the booking details</Text>
// //       </View>

// //       <View style={styles.form}>
// //         <View style={styles.inputContainer}>
// //           <Text style={styles.label}>Service Type *</Text>
// //           <View style={styles.radioContainer}>
// //             {caretaker.specialization === 'both' ? (
// //               <>
// //                 <TouchableOpacity
// //                   style={[styles.radioButton, formData.serviceType === 'child-care' && styles.radioActive]}
// //                   onPress={() => handleChange('serviceType', 'child-care')}
// //                 >
// //                   <Text style={[styles.radioText, formData.serviceType === 'child-care' && styles.radioTextActive]}>
// //                     Child Care
// //                   </Text>
// //                 </TouchableOpacity>
// //                 <TouchableOpacity
// //                   style={[styles.radioButton, formData.serviceType === 'elderly-care' && styles.radioActive]}
// //                   onPress={() => handleChange('serviceType', 'elderly-care')}
// //                 >
// //                   <Text style={[styles.radioText, formData.serviceType === 'elderly-care' && styles.radioTextActive]}>
// //                     Elderly Care
// //                   </Text>
// //                 </TouchableOpacity>
// //               </>
// //             ) : (
// //               <Text style={styles.infoText}>
// //                 {caretaker.specialization === 'child-care' ? 'Child Care' : 'Elderly Care'}
// //               </Text>
// //             )}
// //           </View>
// //         </View>

// //         <View style={styles.inputContainer}>
// //           <Text style={styles.label}>Start Date & Time *</Text>
// //           <TextInput
// //             style={styles.input}
// //             placeholder="YYYY-MM-DD HH:MM (e.g., 2025-11-01 09:00)"
// //             value={formData.startDate}
// //             onChangeText={(value) => handleChange('startDate', value)}
// //           />
// //           <Text style={styles.hint}>Format: YYYY-MM-DD HH:MM</Text>
// //         </View>

// //         <View style={styles.inputContainer}>
// //           <Text style={styles.label}>Duration (Hours) *</Text>
// //           <TextInput
// //             style={styles.input}
// //             placeholder="Enter number of hours"
// //             value={formData.hours}
// //             onChangeText={(value) => handleChange('hours', value)}
// //             keyboardType="numeric"
// //           />
// //         </View>

// //         <View style={styles.inputContainer}>
// //           <Text style={styles.label}>Service Address *</Text>
// //           <TextInput
// //             style={[styles.input, styles.textArea]}
// //             placeholder="Enter complete address"
// //             value={formData.address}
// //             onChangeText={(value) => handleChange('address', value)}
// //             multiline
// //             numberOfLines={3}
// //           />
// //         </View>

// //         <View style={styles.inputContainer}>
// //           <Text style={styles.label}>Special Requirements</Text>
// //           <TextInput
// //             style={[styles.input, styles.textArea]}
// //             placeholder="Any special requirements or instructions"
// //             value={formData.specialRequirements}
// //             onChangeText={(value) => handleChange('specialRequirements', value)}
// //             multiline
// //             numberOfLines={3}
// //           />
// //         </View>

// //         <View style={styles.summaryCard}>
// //           <Text style={styles.summaryTitle}>Booking Summary</Text>
          
// //           <View style={styles.summaryRow}>
// //             <Text style={styles.summaryLabel}>Caretaker:</Text>
// //             <Text style={styles.summaryValue}>{caretaker.name}</Text>
// //           </View>
          
// //           <View style={styles.summaryRow}>
// //             <Text style={styles.summaryLabel}>Hourly Rate:</Text>
// //             <Text style={styles.summaryValue}>₹{caretaker.hourlyRate}</Text>
// //           </View>
          
// //           <View style={styles.summaryRow}>
// //             <Text style={styles.summaryLabel}>Hours:</Text>
// //             <Text style={styles.summaryValue}>{formData.hours || 0}</Text>
// //           </View>
          
// //           <View style={styles.divider} />
          
// //           <View style={styles.summaryRow}>
// //             <Text style={styles.totalLabel}>Total Amount:</Text>
// //             <Text style={styles.totalValue}>₹{calculateTotal()}</Text>
// //           </View>
// //         </View>

// //         <TouchableOpacity
// //           style={[styles.submitButton, loading && styles.buttonDisabled]}
// //           onPress={handleSubmit}
// //           disabled={loading}
// //         >
// //           <Text style={styles.submitButtonText}>
// //             {loading ? 'Creating Booking...' : 'Confirm Booking'}
// //           </Text>
// //         </TouchableOpacity>
// //       </View>
// //     </ScrollView>
// //   );
// // };

// // const styles = StyleSheet.create({
// //   container: {
// //     flex: 1,
// //     backgroundColor: COLORS.light
// //   },
// //   header: {
// //     backgroundColor: COLORS.primary,
// //     padding: 20,
// //     paddingTop: 30
// //   },
// //   title: {
// //     fontSize: 24,
// //     fontWeight: 'bold',
// //     color: COLORS.white,
// //     marginBottom: 5
// //   },
// //   subtitle: {
// //     fontSize: 14,
// //     color: COLORS.white,
// //     opacity: 0.9
// //   },
// //   form: {
// //     padding: 20
// //   },
// //   inputContainer: {
// //     marginBottom: 20
// //   },
// //   label: {
// //     fontSize: 16,
// //     fontWeight: '600',
// //     color: COLORS.dark,
// //     marginBottom: 8
// //   },
// //   input: {
// //     borderWidth: 1,
// //     borderColor: COLORS.gray,
// //     borderRadius: 10,
// //     padding: 12,
// //     fontSize: 14,
// //     backgroundColor: COLORS.white
// //   },
// //   textArea: {
// //     height: 80,
// //     textAlignVertical: 'top'
// //   },
// //   hint: {
// //     fontSize: 12,
// //     color: COLORS.gray,
// //     marginTop: 4
// //   },
// //   radioContainer: {
// //     flexDirection: 'row'
// //   },
// //   radioButton: {
// //     flex: 1,
// //     padding: 12,
// //     borderRadius: 10,
// //     borderWidth: 1,
// //     borderColor: COLORS.gray,
// //     alignItems: 'center',
// //     marginRight: 10,
// //     backgroundColor: COLORS.white
// //   },
// //   radioActive: {
// //     backgroundColor: COLORS.primary,
// //     borderColor: COLORS.primary
// //   },
// //   radioText: {
// //     fontSize: 14,
// //     color: COLORS.gray,
// //     fontWeight: '600'
// //   },
// //   radioTextActive: {
// //     color: COLORS.white
// //   },
// //   infoText: {
// //     fontSize: 14,
// //     color: COLORS.dark,
// //     fontWeight: '600'
// //   },
// //   summaryCard: {
// //     backgroundColor: COLORS.white,
// //     padding: 20,
// //     borderRadius: 12,
// //     marginBottom: 20,
// //     elevation: 2,
// //     shadowColor: '#000',
// //     shadowOffset: { width: 0, height: 1 },
// //     shadowOpacity: 0.1,
// //     shadowRadius: 2
// //   },
// //   summaryTitle: {
// //     fontSize: 18,
// //     fontWeight: 'bold',
// //     color: COLORS.dark,
// //     marginBottom: 15
// //   },
// //   summaryRow: {
// //     flexDirection: 'row',
// //     justifyContent: 'space-between',
// //     marginBottom: 10
// //   },
// //   summaryLabel: {
// //     fontSize: 14,
// //     color: COLORS.gray
// //   },
// //   summaryValue: {
// //     fontSize: 14,
// //     color: COLORS.dark,
// //     fontWeight: '600'
// //   },
// //   divider: {
// //     height: 1,
// //     backgroundColor: COLORS.gray,
// //     marginVertical: 10
// //   },
// //   totalLabel: {
// //     fontSize: 16,
// //     fontWeight: 'bold',
// //     color: COLORS.dark
// //   },
// //   totalValue: {
// //     fontSize: 18,
// //     fontWeight: 'bold',
// //     color: COLORS.success
// //   },
// //   submitButton: {
// //     backgroundColor: COLORS.primary,
// //     padding: 16,
// //     borderRadius: 10,
// //     alignItems: 'center'
// //   },
// //   buttonDisabled: {
// //     opacity: 0.6
// //   },
// //   submitButtonText: {
// //     color: COLORS.white,
// //     fontSize: 18,
// //     fontWeight: 'bold'
// //   }
// // });

// // export default BookingScreen;




// // // src/screens/BookingScreen.js
// // import React, { useState } from 'react';
// // import { ScrollView, StyleSheet, Text, View, TouchableOpacity, Alert } from 'react-native';
// // import { COLORS } from '../utils/constants';

// // const BookingScreen = ({ navigation, route }) => {
// //   const { caretaker } = route.params || {};
// //   const [selectedDate, setSelectedDate] = useState('');
// //   const [selectedTime, setSelectedTime] = useState('');

// //   const handleBook = () => {
// //     Alert.alert(
// //       'Booking Confirmed',
// //       `Your booking with ${caretaker?.name} has been confirmed!`,
// //       [
// //         {
// //           text: 'OK',
// //           onPress: () => navigation.navigate('MyBookingsTab')
// //         }
// //       ]
// //     );
// //   };

// //   if (!caretaker) {
// //     return (
// //       <View style={styles.container}>
// //         <Text style={styles.errorText}>No caretaker information available</Text>
// //       </View>
// //     );
// //   }

// //   return (
// //     <ScrollView style={styles.container}>
// //       <View style={styles.header}>
// //         <Text style={styles.title}>Book Service</Text>
// //       </View>

// //       <View style={styles.caretakerInfo}>
// //         <Text style={styles.caretakerName}>{caretaker.name}</Text>
// //         <Text style={styles.caretakerSpecialty}>{caretaker.specialty}</Text>
// //         <Text style={styles.caretakerRate}>${caretaker.rate}/hour</Text>
// //       </View>

// //       <View style={styles.bookingForm}>
// //         <Text style={styles.sectionTitle}>Select Date</Text>
// //         <TextInput
// //           style={styles.input}
// //           placeholder="Select date (e.g., 2024-01-15)"
// //           value={selectedDate}
// //           onChangeText={setSelectedDate}
// //         />

// //         <Text style={styles.sectionTitle}>Select Time</Text>
// //         <TextInput
// //           style={styles.input}
// //           placeholder="Select time (e.g., 14:00)"
// //           value={selectedTime}
// //           onChangeText={setSelectedTime}
// //         />

// //         <Text style={styles.sectionTitle}>Service Details</Text>
// //         <TextInput
// //           style={[styles.input, styles.textArea]}
// //           placeholder="Describe your service requirements..."
// //           multiline
// //           numberOfLines={4}
// //         />

// //         <View style={styles.summary}>
// //           <Text style={styles.summaryTitle}>Booking Summary</Text>
// //           <View style={styles.summaryRow}>
// //             <Text style={styles.summaryLabel}>Caretaker:</Text>
// //             <Text style={styles.summaryValue}>{caretaker.name}</Text>
// //           </View>
// //           <View style={styles.summaryRow}>
// //             <Text style={styles.summaryLabel}>Rate:</Text>
// //             <Text style={styles.summaryValue}>${caretaker.rate}/hour</Text>
// //           </View>
// //           <View style={styles.summaryRow}>
// //             <Text style={styles.summaryLabel}>Date:</Text>
// //             <Text style={styles.summaryValue}>{selectedDate || 'Not selected'}</Text>
// //           </View>
// //           <View style={styles.summaryRow}>
// //             <Text style={styles.summaryLabel}>Time:</Text>
// //             <Text style={styles.summaryValue}>{selectedTime || 'Not selected'}</Text>
// //           </View>
// //         </View>

// //         <TouchableOpacity style={styles.bookButton} onPress={handleBook}>
// //           <Text style={styles.bookButtonText}>Confirm Booking</Text>
// //         </TouchableOpacity>
// //       </View>
// //     </ScrollView>
// //   );
// // };

// // const styles = StyleSheet.create({
// //   container: {
// //     flex: 1,
// //     backgroundColor: COLORS.light,
// //   },
// //   header: {
// //     backgroundColor: COLORS.primary,
// //     padding: 20,
// //     paddingTop: 40,
// //   },
// //   title: {
// //     fontSize: 24,
// //     fontWeight: 'bold',
// //     color: COLORS.white,
// //   },
// //   caretakerInfo: {
// //     backgroundColor: COLORS.white,
// //     margin: 15,
// //     padding: 20,
// //     borderRadius: 12,
// //     elevation: 2,
// //   },
// //   caretakerName: {
// //     fontSize: 20,
// //     fontWeight: 'bold',
// //     color: COLORS.dark,
// //     marginBottom: 5,
// //   },
// //   caretakerSpecialty: {
// //     fontSize: 16,
// //     color: COLORS.gray,
// //     marginBottom: 5,
// //   },
// //   caretakerRate: {
// //     fontSize: 18,
// //     fontWeight: 'bold',
// //     color: COLORS.primary,
// //   },
// //   bookingForm: {
// //     backgroundColor: COLORS.white,
// //     margin: 15,
// //     padding: 20,
// //     borderRadius: 12,
// //     elevation: 2,
// //   },
// //   sectionTitle: {
// //     fontSize: 18,
// //     fontWeight: 'bold',
// //     color: COLORS.dark,
// //     marginBottom: 10,
// //     marginTop: 15,
// //   },
// //   input: {
// //     borderWidth: 1,
// //     borderColor: COLORS.gray,
// //     borderRadius: 8,
// //     padding: 12,
// //     fontSize: 16,
// //     backgroundColor: COLORS.light,
// //   },
// //   textArea: {
// //     height: 100,
// //     textAlignVertical: 'top',
// //   },
// //   summary: {
// //     backgroundColor: COLORS.light,
// //     padding: 15,
// //     borderRadius: 8,
// //     marginTop: 20,
// //   },
// //   summaryTitle: {
// //     fontSize: 16,
// //     fontWeight: 'bold',
// //     color: COLORS.dark,
// //     marginBottom: 10,
// //   },
// //   summaryRow: {
// //     flexDirection: 'row',
// //     justifyContent: 'space-between',
// //     marginBottom: 5,
// //   },
// //   summaryLabel: {
// //     fontSize: 14,
// //     color: COLORS.gray,
// //   },
// //   summaryValue: {
// //     fontSize: 14,
// //     fontWeight: '600',
// //     color: COLORS.dark,
// //   },
// //   bookButton: {
// //     backgroundColor: COLORS.primary,
// //     padding: 15,
// //     borderRadius: 10,
// //     alignItems: 'center',
// //     marginTop: 20,
// //   },
// //   bookButtonText: {
// //     color: COLORS.white,
// //     fontSize: 18,
// //     fontWeight: 'bold',
// //   },
// //   errorText: {
// //     fontSize: 16,
// //     color: COLORS.gray,
// //     textAlign: 'center',
// //     marginTop: 50,
// //   },
// // });

// // export default BookingScreen;

// import React, { useState } from 'react';
// import {
//   ScrollView,
//   StyleSheet,
//   Text,
//   View,
//   TouchableOpacity,
//   Alert,
//   TextInput,
//   SafeAreaView,
//   KeyboardAvoidingView,
//   Platform,
//   ToastAndroid
// } from 'react-native';
// import { COLORS } from '../utils/constants';

// const BookingScreen = ({ navigation, route }) => {
//   const { caretaker } = route.params || {};
//   const [selectedDate, setSelectedDate] = useState('');
//   const [selectedTime, setSelectedTime] = useState('');
//   const [serviceDetails, setServiceDetails] = useState('');

//   const handleBook = () => {
//     if (!selectedDate || !selectedTime) {
//       Alert.alert('Missing Information', 'Please select both date and time before confirming.');
//       return;
//     }

//     // ✅ Show success popup
//     if (Platform.OS === 'android') {
//       ToastAndroid.show('✅ Service booked successfully!', ToastAndroid.SHORT);
//     } else {
//       Alert.alert('Success', 'Service booked successfully!');
//     }

//     // ✅ Navigate after short delay
//     setTimeout(() => {
//       navigation.navigate('MyBookingsTab');
//     }, 1200);
//   };

//   if (!caretaker) {
//     return (
//       <View style={styles.centerContainer}>
//         <Text style={styles.errorText}>No caretaker information available</Text>
//       </View>
//     );
//   }

//   return (
//     <SafeAreaView style={styles.safeArea}>
//       <KeyboardAvoidingView
//         behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
//         style={{ flex: 1 }}
//         keyboardVerticalOffset={80}
//       >
//         <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
//           {/* Header */}
//           <View style={styles.header}>
//             <Text style={styles.title}>Book Service</Text>
//           </View>

//           {/* Caretaker Info */}
//           <View style={styles.card}>
//             <Text style={styles.caretakerName}>{caretaker.name}</Text>
//             <Text style={styles.caretakerSpecialty}>{caretaker.specialty}</Text>
//             <Text style={styles.caretakerRate}>${caretaker.rate}/hour</Text>
//           </View>

//           {/* Booking Form */}
//           <View style={styles.card}>
//             <Text style={styles.sectionTitle}>Select Date</Text>
//             <TextInput
//               style={styles.input}
//               placeholder="e.g., 2025-11-12"
//               value={selectedDate}
//               onChangeText={setSelectedDate}
//             />

//             <Text style={styles.sectionTitle}>Select Time</Text>
//             <TextInput
//               style={styles.input}
//               placeholder="e.g., 14:00"
//               value={selectedTime}
//               onChangeText={setSelectedTime}
//             />

//             <Text style={styles.sectionTitle}>Service Details</Text>
//             <TextInput
//               style={[styles.input, styles.textArea]}
//               placeholder="Describe your service requirements..."
//               multiline
//               numberOfLines={4}
//               value={serviceDetails}
//               onChangeText={setServiceDetails}
//             />

//             {/* Summary */}
//             <View style={styles.summary}>
//               <Text style={styles.summaryTitle}>Booking Summary</Text>
//               <View style={styles.summaryRow}>
//                 <Text style={styles.summaryLabel}>Caretaker:</Text>
//                 <Text style={styles.summaryValue}>{caretaker.name}</Text>
//               </View>
//               <View style={styles.summaryRow}>
//                 <Text style={styles.summaryLabel}>Rate:</Text>
//                 <Text style={styles.summaryValue}>${caretaker.rate}/hour</Text>
//               </View>
//               <View style={styles.summaryRow}>
//                 <Text style={styles.summaryLabel}>Date:</Text>
//                 <Text style={styles.summaryValue}>{selectedDate || 'Not selected'}</Text>
//               </View>
//               <View style={styles.summaryRow}>
//                 <Text style={styles.summaryLabel}>Time:</Text>
//                 <Text style={styles.summaryValue}>{selectedTime || 'Not selected'}</Text>
//               </View>
//             </View>

//             {/* Confirm Button */}
//             <TouchableOpacity style={styles.bookButton} onPress={handleBook}>
//               <Text style={styles.bookButtonText}>Confirm Booking</Text>
//             </TouchableOpacity>
//           </View>

//           <View style={{ height: 50 }} />
//         </ScrollView>
//       </KeyboardAvoidingView>
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   safeArea: {
//     flex: 1,
//     backgroundColor: COLORS.background || '#f5f5f5',
//   },
//   scrollContainer: {
//     padding: 15,
//     paddingBottom: 100,
//   },
//   header: {
//     backgroundColor: COLORS.primary,
//     padding: 20,
//     borderRadius: 12,
//     marginBottom: 15,
//   },
//   title: {
//     fontSize: 22,
//     fontWeight: '700',
//     color: COLORS.white,
//     textAlign: 'center',
//   },
//   card: {
//     backgroundColor: COLORS.white,
//     borderRadius: 12,
//     padding: 20,
//     marginBottom: 20,
//     shadowColor: '#000',
//     shadowOpacity: 0.1,
//     shadowRadius: 5,
//     elevation: 3,
//   },
//   caretakerName: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     color: COLORS.dark,
//   },
//   caretakerSpecialty: {
//     fontSize: 16,
//     color: COLORS.gray,
//     marginVertical: 4,
//   },
//   caretakerRate: {
//     fontSize: 18,
//     fontWeight: '600',
//     color: COLORS.primary,
//   },
//   sectionTitle: {
//     fontSize: 16,
//     fontWeight: '600',
//     color: COLORS.dark,
//     marginTop: 10,
//     marginBottom: 8,
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: COLORS.gray,
//     borderRadius: 8,
//     padding: 10,
//     fontSize: 15,
//     backgroundColor: COLORS.light,
//   },
//   textArea: {
//     height: 100,
//     textAlignVertical: 'top',
//   },
//   summary: {
//     backgroundColor: COLORS.light,
//     borderRadius: 8,
//     padding: 15,
//     marginTop: 15,
//   },
//   summaryTitle: {
//     fontSize: 16,
//     fontWeight: 'bold',
//     color: COLORS.dark,
//     marginBottom: 10,
//   },
//   summaryRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginBottom: 5,
//   },
//   summaryLabel: {
//     color: COLORS.gray,
//     fontSize: 14,
//   },
//   summaryValue: {
//     fontWeight: '600',
//     color: COLORS.dark,
//   },
//   bookButton: {
//     backgroundColor: COLORS.primary,
//     padding: 14,
//     borderRadius: 10,
//     alignItems: 'center',
//     marginTop: 20,
//   },
//   bookButtonText: {
//     color: COLORS.white,
//     fontSize: 17,
//     fontWeight: 'bold',
//   },
//   centerContainer: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: COLORS.light,
//   },
//   errorText: {
//     fontSize: 16,
//     color: COLORS.gray,
//   },
// });

// export default BookingScreen;

import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Platform,
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useNavigation } from "@react-navigation/native";
import { COLORS } from "../utils/constants";

const BookingScreen = ({ route }) => {
  const { service } = route.params || {};
  const navigation = useNavigation();

  const [loading, setLoading] = useState(false);
  const [date, setDate] = useState(new Date());
  const [time, setTime] = useState(new Date());
  const [address, setAddress] = useState("");
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);

  const formatDate = (d) =>
    d.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  const formatTime = (t) =>
    t.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  const handleBook = () => {
    if (!address.trim()) {
      showToast("⚠️ Please enter your address!");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      const msg = `✅ Service "${service?.name}" booked successfully for ${formatDate(
        date
      )} at ${formatTime(time)}!`;
      showToast(msg);
      setTimeout(() => {
        navigation.navigate("MyBookings");
      }, 2000);
    }, 1000);
  };

  // ✅ Web + Mobile Toast Function
  const showToast = (message) => {
    if (Platform.OS === "web") {
      const toast = document.createElement("div");
      toast.innerText = message;
      toast.style.position = "fixed";
      toast.style.bottom = "30px";
      toast.style.left = "50%";
      toast.style.transform = "translateX(-50%)";
      toast.style.background = "#28a745";
      toast.style.color = "white";
      toast.style.padding = "12px 18px";
      toast.style.borderRadius = "8px";
      toast.style.fontSize = "16px";
      toast.style.zIndex = 9999;
      toast.style.boxShadow = "0 2px 6px rgba(0,0,0,0.2)";
      document.body.appendChild(toast);
      setTimeout(() => {
        toast.style.transition = "opacity 0.5s";
        toast.style.opacity = "0";
        setTimeout(() => document.body.removeChild(toast), 500);
      }, 2000);
    } else {
      alert(message);
    }
  };

  return (
    <View style={styles.mainContainer}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.header}>
          <Text style={styles.title}>Book Your Service</Text>
        </View>

        <View style={styles.detailsContainer}>
          <Text style={styles.label}>Service Name:</Text>
          <Text style={styles.value}>{service?.name || "Not Available"}</Text>

          <Text style={styles.label}>Price:</Text>
          <Text style={styles.value}>₹ {service?.price || "0"}</Text>

          <Text style={styles.label}>Description:</Text>
          <Text style={styles.value}>
            {service?.description || "No description available."}
          </Text>

          <Text style={styles.label}>Select Date:</Text>
          {Platform.OS === "web" ? (
            <input
              type="date"
              className="date-input"
              onChange={(e) => setDate(new Date(e.target.value))}
              style={styles.webInput}
            />
          ) : (
            <>
              <TouchableOpacity
                style={styles.selectorButton}
                onPress={() => setShowDatePicker(true)}
              >
                <Text style={styles.selectorText}>{formatDate(date)}</Text>
              </TouchableOpacity>

              {showDatePicker && (
                <DateTimePicker
                  value={date}
                  mode="date"
                  display="default"
                  minimumDate={new Date()}
                  onChange={(event, selectedDate) => {
                    setShowDatePicker(false);
                    if (selectedDate) setDate(selectedDate);
                  }}
                />
              )}
            </>
          )}

          <Text style={styles.label}>Select Time:</Text>
          {Platform.OS === "web" ? (
            <input
              type="time"
              className="time-input"
              onChange={(e) => {
                const [hours, minutes] = e.target.value.split(":");
                const newTime = new Date();
                newTime.setHours(hours);
                newTime.setMinutes(minutes);
                setTime(newTime);
              }}
              style={styles.webInput}
            />
          ) : (
            <>
              <TouchableOpacity
                style={styles.selectorButton}
                onPress={() => setShowTimePicker(true)}
              >
                <Text style={styles.selectorText}>{formatTime(time)}</Text>
              </TouchableOpacity>

              {showTimePicker && (
                <DateTimePicker
                  value={time}
                  mode="time"
                  display="default"
                  is24Hour={true}
                  onChange={(event, selectedTime) => {
                    setShowTimePicker(false);
                    if (selectedTime) setTime(selectedTime);
                  }}
                />
              )}
            </>
          )}

          <Text style={styles.label}>Address:</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your address"
            placeholderTextColor={COLORS.gray}
            value={address}
            onChangeText={setAddress}
            multiline
          />
        </View>

        <TouchableOpacity
          style={[styles.bookButton, loading && { opacity: 0.6 }]}
          onPress={handleBook}
          disabled={loading}
        >
          <Text style={styles.bookButtonText}>
            {loading ? "Booking..." : "Confirm Booking"}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: COLORS.light,
  },
  scrollContainer: {
    padding: 20,
    paddingBottom: 100,
  },
  header: {
    backgroundColor: COLORS.primary,
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: COLORS.white,
    textAlign: "center",
  },
  detailsContainer: {
    backgroundColor: COLORS.white,
    padding: 20,
    borderRadius: 10,
    elevation: 3,
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: "bold",
    color: COLORS.dark,
    marginTop: 10,
  },
  value: {
    fontSize: 15,
    color: COLORS.gray,
    marginBottom: 5,
  },
  selectorButton: {
    marginTop: 5,
    padding: 10,
    backgroundColor: COLORS.light,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.gray,
  },
  selectorText: {
    color: COLORS.dark,
    fontSize: 15,
  },
  input: {
    backgroundColor: COLORS.light,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.gray,
    padding: 10,
    marginTop: 5,
    color: COLORS.dark,
    minHeight: 60,
  },
  webInput: {
    marginTop: 5,
    padding: 10,
    border: "1px solid #ccc",
    borderRadius: 8,
    fontSize: 15,
    width: "100%",
  },
  bookButton: {
    backgroundColor: COLORS.primary,
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 20,
  },
  bookButtonText: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: "bold",
  },
});

export default BookingScreen;

