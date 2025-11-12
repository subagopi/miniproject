// import { useContext } from 'react';
// import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
// import { AuthContext } from '../context/AuthContext';
// import { COLORS } from '../utils/constants';

// const ProfileScreen = () => {
//   const { user, logout } = useContext(AuthContext);

//   const handleLogout = () => {
//     Alert.alert(
//       'Logout',
//       'Are you sure you want to logout?',
//       [
//         { text: 'Cancel', style: 'cancel' },
//         { text: 'Logout', onPress: logout, style: 'destructive' }
//       ]
//     );
//   };

//   return (
//     <ScrollView style={styles.container}>
//       <View style={styles.header}>
//         <View style={styles.avatarContainer}>
//           <Text style={styles.avatarText}>{user?.name?.charAt(0).toUpperCase()}</Text>
//         </View>
//         <Text style={styles.name}>{user?.name}</Text>
//         <Text style={styles.email}>{user?.email}</Text>
//       </View>

//       <View style={styles.section}>
//         <Text style={styles.sectionTitle}>Account Information</Text>
        
//         <View style={styles.infoCard}>
//           <View style={styles.infoRow}>
//             <Text style={styles.infoLabel}>Full Name</Text>
//             <Text style={styles.infoValue}>{user?.name}</Text>
//           </View>

//           <View style={styles.divider} />

//           <View style={styles.infoRow}>
//             <Text style={styles.infoLabel}>Email</Text>
//             <Text style={styles.infoValue}>{user?.email}</Text>
//           </View>

//           <View style={styles.divider} />

//           <View style={styles.infoRow}>
//             <Text style={styles.infoLabel}>Phone</Text>
//             <Text style={styles.infoValue}>{user?.phone || 'Not provided'}</Text>
//           </View>

//           <View style={styles.divider} />

//           <View style={styles.infoRow}>
//             <Text style={styles.infoLabel}>Account Type</Text>
//             <Text style={styles.infoValue}>
//               {user?.role === 'admin' ? 'Administrator' : 'User'}
//             </Text>
//           </View>
//         </View>
//       </View>

//       <View style={styles.section}>
//         <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
//           <Text style={styles.logoutButtonText}>Logout</Text>
//         </TouchableOpacity>
//       </View>

//       <View style={styles.footer}>
//         <Text style={styles.footerText}>CaretakerService v1.0.0</Text>
//         <Text style={styles.footerSubtext}>Safe & Trusted Care</Text>
//       </View>
//     </ScrollView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: COLORS.light
//   },
//   header: {
//     backgroundColor: COLORS.primary,
//     padding: 30,
//     alignItems: 'center'
//   },
//   avatarContainer: {
//     width: 100,
//     height: 100,
//     borderRadius: 50,
//     backgroundColor: COLORS.white,
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginBottom: 15
//   },
//   avatarText: {
//     fontSize: 40,
//     fontWeight: 'bold',
//     color: COLORS.primary
//   },
//   name: {
//     fontSize: 24,
//     fontWeight: 'bold',
//     color: COLORS.white,
//     marginBottom: 5
//   },
//   email: {
//     fontSize: 14,
//     color: COLORS.white,
//     opacity: 0.9
//   },
//   section: {
//     padding: 20
//   },
//   sectionTitle: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     color: COLORS.dark,
//     marginBottom: 15
//   },
//   infoCard: {
//     backgroundColor: COLORS.white,
//     borderRadius: 12,
//     padding: 15,
//     elevation: 2,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 1 },
//     shadowOpacity: 0.1,
//     shadowRadius: 2
//   },
//   infoRow: {
//     paddingVertical: 12
//   },
//   infoLabel: {
//     fontSize: 13,
//     color: COLORS.gray,
//     marginBottom: 4
//   },
//   infoValue: {
//     fontSize: 16,
//     color: COLORS.dark,
//     fontWeight: '600'
//   },
//   divider: {
//     height: 1,
//     backgroundColor: COLORS.light
//   },
//   logoutButton: {
//     backgroundColor: COLORS.danger,
//     padding: 15,
//     borderRadius: 10,
//     alignItems: 'center'
//   },
//   logoutButtonText: {
//     color: COLORS.white,
//     fontSize: 16,
//     fontWeight: 'bold'
//   },
//   footer: {
//     alignItems: 'center',
//     padding: 30
//   },
//   footerText: {
//     fontSize: 12,
//     color: COLORS.gray,
//     marginBottom: 4
//   },
//   footerSubtext: {
//     fontSize: 10,
//     color: COLORS.gray
//   }
// });

// export default ProfileScreen;



// src/screens/ProfileScreen.js
import React, { useContext } from 'react';
import { ScrollView, StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { AuthContext } from '../context/AuthContext';
import { COLORS } from '../utils/constants';

const ProfileScreen = ({ navigation }) => {
  const { user, logout } = useContext(AuthContext);

  const handleLogout = () => {
    logout();
    navigation.replace('Login');
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Profile</Text>
      </View>
      
      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {user?.name?.charAt(0)?.toUpperCase() || 'U'}
          </Text>
        </View>
        
        <Text style={styles.userName}>{user?.name}</Text>
        <Text style={styles.userEmail}>{user?.email}</Text>
        <Text style={styles.userRole}>Role: {user?.role}</Text>
        
        {user?.phone && (
          <Text style={styles.userDetail}>📞 {user.phone}</Text>
        )}
        {user?.city && (
          <Text style={styles.userDetail}>📍 {user.city}</Text>
        )}
      </View>

      <View style={styles.menuSection}>
        <TouchableOpacity style={styles.menuItem}>
          <Text style={styles.menuText}>Edit Profile</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.menuItem}>
          <Text style={styles.menuText}>Settings</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.menuItem}>
          <Text style={styles.menuText}>Help & Support</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.menuItem}>
          <Text style={styles.menuText}>About</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>Logout</Text>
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
    paddingTop: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  profileCard: {
    backgroundColor: COLORS.white,
    margin: 15,
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },
  avatarText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  userName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.dark,
    marginBottom: 5,
  },
  userEmail: {
    fontSize: 16,
    color: COLORS.gray,
    marginBottom: 5,
  },
  userRole: {
    fontSize: 14,
    color: COLORS.primary,
    marginBottom: 15,
    fontWeight: '600',
  },
  userDetail: {
    fontSize: 14,
    color: COLORS.gray,
    marginBottom: 5,
  },
  menuSection: {
    backgroundColor: COLORS.white,
    margin: 15,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  menuItem: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.light,
  },
  menuText: {
    fontSize: 16,
    color: COLORS.dark,
  },
  logoutButton: {
    backgroundColor: '#ff4444',
    margin: 15,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  logoutText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default ProfileScreen;