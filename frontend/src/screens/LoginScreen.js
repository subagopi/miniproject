// import { useContext, useState } from 'react';
// import {
//   Alert,
//   KeyboardAvoidingView,
//   Platform,
//   ScrollView,
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View
// } from 'react-native';
// import { AuthContext } from '../context/AuthContext';
// import { COLORS } from '../utils/constants';

// const LoginScreen = ({ navigation }) => {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [isAdmin, setIsAdmin] = useState(false);
//   const [loading, setLoading] = useState(false);

//   const { login } = useContext(AuthContext);

//   const handleLogin = async () => {
//     if (!email || !password) {
//       Alert.alert('Error', 'Please fill all fields');
//       return;
//     }

//     setLoading(true);
//     const result = await login(email, password, isAdmin);
//     setLoading(false);

//     if (!result.success) {
//       Alert.alert('Login Failed', result.message);
//     }
//   };

//   return (
//     <KeyboardAvoidingView
//       behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
//       style={styles.container}
//     >
//       <ScrollView contentContainerStyle={styles.scrollContent}>
//         <View style={styles.header}>
//           <Text style={styles.title}>CaretakerService</Text>
//           <Text style={styles.subtitle}>Safe & Trusted Care</Text>
//         </View>

//         <View style={styles.form}>
//           <View style={styles.toggleContainer}>
//             <TouchableOpacity
//               style={[styles.toggleButton, !isAdmin && styles.toggleActive]}
//               onPress={() => setIsAdmin(false)}
//             >
//               <Text style={[styles.toggleText, !isAdmin && styles.toggleTextActive]}>
//                 User
//               </Text>
//             </TouchableOpacity>

//             <TouchableOpacity
//               style={[styles.toggleButton, isAdmin && styles.toggleActive]}
//               onPress={() => setIsAdmin(true)}
//             >
//               <Text style={[styles.toggleText, isAdmin && styles.toggleTextActive]}>
//                 Admin
//               </Text>
//             </TouchableOpacity>
//           </View>

//           <View style={styles.inputContainer}>
//             <Text style={styles.label}>Email</Text>
//             <TextInput
//               style={styles.input}
//               placeholder="Enter your email"
//               value={email}
//               onChangeText={setEmail}
//               keyboardType="email-address"
//               autoCapitalize="none"
//             />
//           </View>

//           <View style={styles.inputContainer}>
//             <Text style={styles.label}>Password</Text>
//             <TextInput
//               style={styles.input}
//               placeholder="Enter your password"
//               value={password}
//               onChangeText={setPassword}
//               secureTextEntry
//             />
//           </View>

//           <TouchableOpacity
//             style={[styles.button, loading && styles.buttonDisabled]}
//             onPress={handleLogin}
//             disabled={loading}
//           >
//             <Text style={styles.buttonText}>
//               {loading ? 'Logging in...' : 'Login'}
//             </Text>
//           </TouchableOpacity>

//           {!isAdmin && (
//             <TouchableOpacity
//               style={styles.linkButton}
//               onPress={() => navigation.navigate('Register')}
//             >
//               <Text style={styles.linkText}>
//                 Don't have an account? <Text style={styles.linkBold}>Sign Up</Text>
//               </Text>
//             </TouchableOpacity>
//           )}

//           {/* Test credentials helper */}
//           <View style={styles.testInfo}>
//             <Text style={styles.testTitle}>Test Credentials:</Text>
//             <Text style={styles.testText}>User: john@example.com / password123</Text>
//             <Text style={styles.testText}>Admin: admin@caretaker.com / admin123</Text>
//           </View>
//         </View>
//       </ScrollView>
//     </KeyboardAvoidingView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: COLORS.light,
//   },
//   scrollContent: {
//     flexGrow: 1,
//     justifyContent: 'center',
//     padding: 20,
//   },
//   header: {
//     alignItems: 'center',
//     marginBottom: 40,
//   },
//   title: {
//     fontSize: 32,
//     fontWeight: 'bold',
//     color: COLORS.primary,
//     marginBottom: 8,
//   },
//   subtitle: {
//     fontSize: 16,
//     color: COLORS.gray,
//   },
//   form: {
//     backgroundColor: COLORS.white,
//     borderRadius: 15,
//     padding: 20,
//     elevation: 3,
//     // ✅ Modern shadow style for React Native Web
//     boxShadow: '0px 2px 4px rgba(0,0,0,0.1)',
//   },
//   toggleContainer: {
//     flexDirection: 'row',
//     marginBottom: 20,
//     backgroundColor: COLORS.light,
//     borderRadius: 10,
//     padding: 4,
//   },
//   toggleButton: {
//     flex: 1,
//     paddingVertical: 10,
//     alignItems: 'center',
//     borderRadius: 8,
//   },
//   toggleActive: {
//     backgroundColor: COLORS.primary,
//   },
//   toggleText: {
//     fontSize: 16,
//     color: COLORS.gray,
//     fontWeight: '600',
//   },
//   toggleTextActive: {
//     color: COLORS.white,
//   },
//   inputContainer: {
//     marginBottom: 20,
//   },
//   label: {
//     fontSize: 14,
//     fontWeight: '600',
//     color: COLORS.dark,
//     marginBottom: 8,
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: COLORS.gray,
//     borderRadius: 10,
//     padding: 12,
//     fontSize: 16,
//   },
//   button: {
//     backgroundColor: COLORS.primary,
//     padding: 15,
//     borderRadius: 10,
//     alignItems: 'center',
//     marginTop: 10,
//   },
//   buttonDisabled: {
//     opacity: 0.6,
//   },
//   buttonText: {
//     color: COLORS.white,
//     fontSize: 18,
//     fontWeight: 'bold',
//   },
//   linkButton: {
//     marginTop: 20,
//     alignItems: 'center',
//   },
//   linkText: {
//     color: COLORS.gray,
//     fontSize: 14,
//   },
//   linkBold: {
//     color: COLORS.primary,
//     fontWeight: 'bold',
//   },
//   testInfo: {
//     marginTop: 20,
//     padding: 10,
//     backgroundColor: COLORS.light,
//     borderRadius: 8,
//   },
//   testTitle: {
//     fontSize: 12,
//     fontWeight: 'bold',
//     color: COLORS.dark,
//     marginBottom: 4,
//   },
//   testText: {
//     fontSize: 11,
//     color: COLORS.gray,
//   },
// });

// export default LoginScreen;




// // src/screens/LoginScreen.js
// import React, { useState, useContext } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   ScrollView,
//   Alert,
//   KeyboardAvoidingView,
//   Platform,
//   Image
// } from 'react-native';
// import { AuthContext } from '../context/AuthContext';
// import { COLORS } from '../utils/constants';

// const LoginScreen = ({ navigation }) => {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [showPassword, setShowPassword] = useState(false);
//   const [errors, setErrors] = useState({});

//   const { login, loading } = useContext(AuthContext);

//   const validateForm = () => {
//     const newErrors = {};

//     if (!email) {
//       newErrors.email = 'Email is required';
//     } else if (!/\S+@\S+\.\S+/.test(email)) {
//       newErrors.email = 'Email is invalid';
//     }

//     if (!password) {
//       newErrors.password = 'Password is required';
//     } else if (password.length < 6) {
//       newErrors.password = 'Password must be at least 6 characters';
//     }

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleLogin = async () => {
//     if (!validateForm()) return;

//     try {
//       console.log('🔄 Starting login process...');
//       const result = await login(email, password);
      
//       if (result.success) {
//         console.log('✅ Login successful, user authenticated:', result.user);
//         // Navigation happens automatically due to state change in AuthContext
//       } else {
//         console.log('❌ Login failed:', result.message);
//         Alert.alert('Login Failed', result.message || 'Please check your credentials and try again.');
//       }
//     } catch (error) {
//       console.log('❌ Login error:', error);
//       Alert.alert('Error', 'An unexpected error occurred. Please try again.');
//     }
//   };

//   const handleForgotPassword = () => {
//     Alert.alert('Forgot Password', 'Please contact support to reset your password.');
//   };

//   return (
//     <KeyboardAvoidingView 
//       style={styles.container}
//       behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
//     >
//       <ScrollView 
//         contentContainerStyle={styles.scrollContainer}
//         showsVerticalScrollIndicator={false}
//       >
//         {/* Header Section */}
//         <View style={styles.header}>
//           <Text style={styles.title}>Welcome Back</Text>
//           <Text style={styles.subtitle}>Sign in to your account</Text>
//         </View>

//         {/* Logo/Image Section */}
//         <View style={styles.logoContainer}>
//           <Text style={styles.logo}></Text>
//           <Text style={styles.appName}>CareTaker</Text>
//         </View>

//         {/* Form Section */}
//         <View style={styles.formContainer}>
//           {/* Email Input */}
//           <View style={styles.inputGroup}>
//             <Text style={styles.label}>Email Address</Text>
//             <TextInput
//               style={[
//                 styles.input,
//                 errors.email && styles.inputError
//               ]}
//               placeholder="Enter your email"
//               placeholderTextColor={COLORS.gray}
//               value={email}
//               onChangeText={(text) => {
//                 setEmail(text);
//                 if (errors.email) {
//                   setErrors(prev => ({ ...prev, email: '' }));
//                 }
//               }}
//               keyboardType="email-address"
//               autoCapitalize="none"
//               autoCorrect={false}
//             />
//             {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}
//           </View>

//           {/* Password Input */}
//           <View style={styles.inputGroup}>
//             <Text style={styles.label}>Password</Text>
//             <View style={styles.passwordContainer}>
//               <TextInput
//                 style={[
//                   styles.input,
//                   styles.passwordInput,
//                   errors.password && styles.inputError
//                 ]}
//                 placeholder="Enter your password"
//                 placeholderTextColor={COLORS.gray}
//                 value={password}
//                 onChangeText={(text) => {
//                   setPassword(text);
//                   if (errors.password) {
//                     setErrors(prev => ({ ...prev, password: '' }));
//                   }
//                 }}
//                 secureTextEntry={!showPassword}
//                 autoCapitalize="none"
//               />
//               <TouchableOpacity
//                 style={styles.eyeButton}
//                 onPress={() => setShowPassword(!showPassword)}
//               >
//                 <Text style={styles.eyeIcon}>
//                   {showPassword ? '👁️' : '👁️‍🗨️'}
//                 </Text>
//               </TouchableOpacity>
//             </View>
//             {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}
//           </View>

//           {/* Forgot Password */}
//           <TouchableOpacity 
//             style={styles.forgotPassword}
//             onPress={handleForgotPassword}
//           >
//             <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
//           </TouchableOpacity>

//           {/* Login Button */}
//           <TouchableOpacity
//             style={[
//               styles.loginButton,
//               (loading || !email || !password) && styles.loginButtonDisabled
//             ]}
//             onPress={handleLogin}
//             disabled={loading || !email || !password}
//           >
//             {loading ? (
//               <Text style={styles.loginButtonText}>Signing In...</Text>
//             ) : (
//               <Text style={styles.loginButtonText}>Sign In</Text>
//             )}
//           </TouchableOpacity>

//           {/* Divider */}
//           <View style={styles.divider}>
//             <View style={styles.dividerLine} />
//             <Text style={styles.dividerText}>OR</Text>
//             <View style={styles.dividerLine} />
//           </View>

//           {/* Register Link */}
//           <View style={styles.registerContainer}>
//             <Text style={styles.registerText}>Don't have an account? </Text>
//             <TouchableOpacity onPress={() => navigation.navigate('Register')}>
//               <Text style={styles.registerLink}>Sign Up</Text>
//             </TouchableOpacity>
//           </View>
//         </View>

//         {/* Demo Credentials */}
//         <View style={styles.demoContainer}>
//           <Text style={styles.demoTitle}>Demo Credentials:</Text>
//           <Text style={styles.demoText}>Email: user@example.com</Text>
//           <Text style={styles.demoText}>Password: password123</Text>
//         </View>
//       </ScrollView>
//     </KeyboardAvoidingView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: COLORS.light,
//   },
//   scrollContainer: {
//     flexGrow: 1,
//     paddingHorizontal: 25,
//     paddingTop: 60,
//     paddingBottom: 30,
//   },
//   header: {
//     alignItems: 'center',
//     marginBottom: 40,
//   },
//   title: {
//     fontSize: 32,
//     fontWeight: 'bold',
//     color: COLORS.primary,
//     marginBottom: 8,
//   },
//   subtitle: {
//     fontSize: 16,
//     color: COLORS.gray,
//   },
//   logoContainer: {
//     alignItems: 'center',
//     marginBottom: 40,
//   },
//   logo: {
//     fontSize: 80,
//     marginBottom: 10,
//   },
//   appName: {
//     fontSize: 28,
//     fontWeight: 'bold',
//     color: COLORS.primary,
//   },
//   formContainer: {
//     backgroundColor: COLORS.white,
//     borderRadius: 20,
//     padding: 25,
//     shadowColor: '#000',
//     shadowOffset: {
//       width: 0,
//       height: 2,
//     },
//     shadowOpacity: 0.1,
//     shadowRadius: 3.84,
//     elevation: 5,
//     marginBottom: 20,
//   },
//   inputGroup: {
//     marginBottom: 20,
//   },
//   label: {
//     fontSize: 16,
//     fontWeight: '600',
//     color: COLORS.dark,
//     marginBottom: 8,
//   },
//   input: {
//     backgroundColor: COLORS.light,
//     borderRadius: 12,
//     paddingHorizontal: 16,
//     paddingVertical: 14,
//     fontSize: 16,
//     color: COLORS.dark,
//     borderWidth: 1,
//     borderColor: COLORS.lightGray,
//   },
//   inputError: {
//     borderColor: COLORS.error,
//   },
//   errorText: {
//     color: COLORS.error,
//     fontSize: 14,
//     marginTop: 5,
//   },
//   passwordContainer: {
//     position: 'relative',
//   },
//   passwordInput: {
//     paddingRight: 50,
//   },
//   eyeButton: {
//     position: 'absolute',
//     right: 16,
//     top: 14,
//   },
//   eyeIcon: {
//     fontSize: 20,
//   },
//   forgotPassword: {
//     alignSelf: 'flex-end',
//     marginBottom: 25,
//   },
//   forgotPasswordText: {
//     color: COLORS.primary,
//     fontSize: 14,
//     fontWeight: '600',
//   },
//   loginButton: {
//     backgroundColor: COLORS.primary,
//     borderRadius: 12,
//     paddingVertical: 16,
//     alignItems: 'center',
//     marginBottom: 20,
//   },
//   loginButtonDisabled: {
//     backgroundColor: COLORS.gray,
//     opacity: 0.6,
//   },
//   loginButtonText: {
//     color: COLORS.white,
//     fontSize: 18,
//     fontWeight: 'bold',
//   },
//   divider: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 20,
//   },
//   dividerLine: {
//     flex: 1,
//     height: 1,
//     backgroundColor: COLORS.lightGray,
//   },
//   dividerText: {
//     color: COLORS.gray,
//     paddingHorizontal: 10,
//     fontSize: 14,
//   },
//   registerContainer: {
//     flexDirection: 'row',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   registerText: {
//     color: COLORS.gray,
//     fontSize: 16,
//   },
//   registerLink: {
//     color: COLORS.primary,
//     fontSize: 16,
//     fontWeight: 'bold',
//   },
//   demoContainer: {
//     backgroundColor: COLORS.light,
//     borderRadius: 12,
//     padding: 15,
//     borderLeftWidth: 4,
//     borderLeftColor: COLORS.info,
//   },
//   demoTitle: {
//     fontSize: 14,
//     fontWeight: 'bold',
//     color: COLORS.dark,
//     marginBottom: 5,
//   },
//   demoText: {
//     fontSize: 12,
//     color: COLORS.gray,
//     marginBottom: 2,
//   },
// });

// export default LoginScreen;




// // src/screens/LoginScreen.js
// import React, { useState, useContext } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   ScrollView,
//   Alert,
//   KeyboardAvoidingView,
//   Platform
// } from 'react-native';
// import { AuthContext } from '../context/AuthContext';
// import { COLORS } from '../utils/constants';

// const LoginScreen = ({ navigation }) => {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [showPassword, setShowPassword] = useState(false);
//   const [errors, setErrors] = useState({});
//   const [isAdminLogin, setIsAdminLogin] = useState(false);

//   const { login, loading } = useContext(AuthContext);

//   const validateForm = () => {
//     const newErrors = {};

//     if (!email) {
//       newErrors.email = 'Email is required';
//     } else if (!/\S+@\S+\.\S+/.test(email)) {
//       newErrors.email = 'Email is invalid';
//     }

//     if (!password) {
//       newErrors.password = 'Password is required';
//     } else if (password.length < 6) {
//       newErrors.password = 'Password must be at least 6 characters';
//     }

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleLogin = async () => {
//     if (!validateForm()) return;

//     try {
//       console.log('🔄 Starting login process...', { 
//         email, 
//         isAdmin: isAdminLogin 
//       });
      
//       const result = await login(email, password);
      
//       if (result.success) {
//         console.log('✅ Login successful, user authenticated:', result.user);
        
//         // Check if admin tried to login but user is not admin
//         if (isAdminLogin && result.user.role !== 'admin') {
//           Alert.alert(
//             'Access Denied',
//             'This account does not have admin privileges. Please use regular login or contact administrator.',
//             [{ text: 'OK', onPress: () => setIsAdminLogin(false) }]
//           );
//           return;
//         }
        
//         // Navigation happens automatically due to state change in AuthContext
//       } else {
//         console.log('❌ Login failed:', result.message);
//         Alert.alert('Login Failed', result.message || 'Please check your credentials and try again.');
//       }
//     } catch (error) {
//       console.log('❌ Login error:', error);
//       Alert.alert('Error', 'An unexpected error occurred. Please try again.');
//     }
//   };

//   const handleForgotPassword = () => {
//     Alert.alert('Forgot Password', 'Please contact support to reset your password.');
//   };

//   const toggleLoginMode = () => {
//     setIsAdminLogin(!isAdminLogin);
//     // Clear form when switching modes
//     setEmail('');
//     setPassword('');
//     setErrors({});
//   };

//   return (
//     <KeyboardAvoidingView 
//       style={styles.container}
//       behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
//     >
//       <ScrollView 
//         contentContainerStyle={styles.scrollContainer}
//         showsVerticalScrollIndicator={false}
//       >
//         {/* Header Section */}
//         <View style={styles.header}>
//           <Text style={styles.title}>
//             {isAdminLogin ? 'Admin Portal' : 'Welcome Back'}
//           </Text>
//           <Text style={styles.subtitle}>
//             {isAdminLogin ? 'Sign in to admin dashboard' : 'Sign in to your account'}
//           </Text>
//         </View>

//         {/* Logo/Image Section */}
//         <View style={styles.logoContainer}>
//           <Text style={styles.logo}>
//             {isAdminLogin ? '👨‍💼' : '👨‍⚕️'}
//           </Text>
//           <Text style={styles.appName}>CareTaker</Text>
//           <Text style={styles.modeText}>
//             {isAdminLogin ? 'Admin Mode' : 'User Mode'}
//           </Text>
//         </View>

//         {/* Login Mode Toggle */}
//         <View style={styles.modeToggleContainer}>
//           <TouchableOpacity
//             style={[
//               styles.modeButton,
//               !isAdminLogin && styles.modeButtonActive
//             ]}
//             onPress={() => setIsAdminLogin(false)}
//           >
//             <Text style={[
//               styles.modeButtonText,
//               !isAdminLogin && styles.modeButtonTextActive
//             ]}>
//               User Login
//             </Text>
//           </TouchableOpacity>
          
//           <TouchableOpacity
//             style={[
//               styles.modeButton,
//               isAdminLogin && styles.modeButtonActive
//             ]}
//             onPress={() => setIsAdminLogin(true)}
//           >
//             <Text style={[
//               styles.modeButtonText,
//               isAdminLogin && styles.modeButtonTextActive
//             ]}>
//               Admin Login
//             </Text>
//           </TouchableOpacity>
//         </View>

//         {/* Form Section */}
//         <View style={styles.formContainer}>
//           {/* Email Input */}
//           <View style={styles.inputGroup}>
//             <Text style={styles.label}>Email Address</Text>
//             <TextInput
//               style={[
//                 styles.input,
//                 errors.email && styles.inputError
//               ]}
//               placeholder="Enter your email"
//               placeholderTextColor={COLORS.gray}
//               value={email}
//               onChangeText={(text) => {
//                 setEmail(text);
//                 if (errors.email) {
//                   setErrors(prev => ({ ...prev, email: '' }));
//                 }
//               }}
//               keyboardType="email-address"
//               autoCapitalize="none"
//               autoCorrect={false}
//             />
//             {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}
//           </View>

//           {/* Password Input */}
//           <View style={styles.inputGroup}>
//             <Text style={styles.label}>Password</Text>
//             <View style={styles.passwordContainer}>
//               <TextInput
//                 style={[
//                   styles.input,
//                   styles.passwordInput,
//                   errors.password && styles.inputError
//                 ]}
//                 placeholder="Enter your password"
//                 placeholderTextColor={COLORS.gray}
//                 value={password}
//                 onChangeText={(text) => {
//                   setPassword(text);
//                   if (errors.password) {
//                     setErrors(prev => ({ ...prev, password: '' }));
//                   }
//                 }}
//                 secureTextEntry={!showPassword}
//                 autoCapitalize="none"
//               />
//               <TouchableOpacity
//                 style={styles.eyeButton}
//                 onPress={() => setShowPassword(!showPassword)}
//               >
//                 <Text style={styles.eyeIcon}>
//                   {showPassword ? '👁️' : '👁️‍🗨️'}
//                 </Text>
//               </TouchableOpacity>
//             </View>
//             {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}
//           </View>

//           {/* Forgot Password */}
//           <TouchableOpacity 
//             style={styles.forgotPassword}
//             onPress={handleForgotPassword}
//           >
//             <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
//           </TouchableOpacity>

//           {/* Login Button */}
//           <TouchableOpacity
//             style={[
//               styles.loginButton,
//               (loading || !email || !password) && styles.loginButtonDisabled
//             ]}
//             onPress={handleLogin}
//             disabled={loading || !email || !password}
//           >
//             {loading ? (
//               <Text style={styles.loginButtonText}>
//                 {isAdminLogin ? 'Signing In as Admin...' : 'Signing In...'}
//               </Text>
//             ) : (
//               <Text style={styles.loginButtonText}>
//                 {isAdminLogin ? 'Sign In as Admin' : 'Sign In'}
//               </Text>
//             )}
//           </TouchableOpacity>

//           {/* Divider */}
//           <View style={styles.divider}>
//             <View style={styles.dividerLine} />
//             <Text style={styles.dividerText}>OR</Text>
//             <View style={styles.dividerLine} />
//           </View>

//           {/* Register Link - Only show for user mode */}
//           {!isAdminLogin && (
//             <View style={styles.registerContainer}>
//               <Text style={styles.registerText}>Don't have an account? </Text>
//               <TouchableOpacity onPress={() => navigation.navigate('Register')}>
//                 <Text style={styles.registerLink}>Sign Up</Text>
//               </TouchableOpacity>
//             </View>
//           )}

//           {/* Switch Mode */}
//           <TouchableOpacity 
//             style={styles.switchModeContainer}
//             onPress={toggleLoginMode}
//           >
//             <Text style={styles.switchModeText}>
//               {isAdminLogin 
//                 ? 'Are you a user? Switch to user login' 
//                 : 'Are you an admin? Switch to admin login'
//               }
//             </Text>
//           </TouchableOpacity>
//         </View>

//         {/* Demo Credentials */}
//         <View style={styles.demoContainer}>
//           <Text style={styles.demoTitle}>
//             {isAdminLogin ? 'Admin Demo Credentials:' : 'Demo Credentials:'}
//           </Text>
//           {isAdminLogin ? (
//             <>
//               <Text style={styles.demoText}>Email: admin@example.com</Text>
//               <Text style={styles.demoText}>Password: admin123</Text>
//               <Text style={styles.demoNote}>
//                 Note: You need an admin account created in the database
//               </Text>
//             </>
//           ) : (
//             <>
//               <Text style={styles.demoText}>Email: user@example.com</Text>
//               <Text style={styles.demoText}>Password: password123</Text>
//             </>
//           )}
//         </View>
//       </ScrollView>
//     </KeyboardAvoidingView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: COLORS.light,
//   },
//   scrollContainer: {
//     flexGrow: 1,
//     paddingHorizontal: 25,
//     paddingTop: 60,
//     paddingBottom: 30,
//   },
//   header: {
//     alignItems: 'center',
//     marginBottom: 30,
//   },
//   title: {
//     fontSize: 32,
//     fontWeight: 'bold',
//     color: COLORS.primary,
//     marginBottom: 8,
//   },
//   subtitle: {
//     fontSize: 16,
//     color: COLORS.gray,
//     textAlign: 'center',
//   },
//   logoContainer: {
//     alignItems: 'center',
//     marginBottom: 30,
//   },
//   logo: {
//     fontSize: 80,
//     marginBottom: 10,
//   },
//   appName: {
//     fontSize: 28,
//     fontWeight: 'bold',
//     color: COLORS.primary,
//     marginBottom: 5,
//   },
//   modeText: {
//     fontSize: 16,
//     color: COLORS.secondary,
//     fontWeight: '600',
//   },
//   modeToggleContainer: {
//     flexDirection: 'row',
//     backgroundColor: COLORS.lightGray,
//     borderRadius: 12,
//     padding: 4,
//     marginBottom: 25,
//   },
//   modeButton: {
//     flex: 1,
//     paddingVertical: 12,
//     borderRadius: 8,
//     alignItems: 'center',
//   },
//   modeButtonActive: {
//     backgroundColor: COLORS.white,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 1 },
//     shadowOpacity: 0.1,
//     shadowRadius: 2,
//     elevation: 2,
//   },
//   modeButtonText: {
//     fontSize: 14,
//     fontWeight: '600',
//     color: COLORS.gray,
//   },
//   modeButtonTextActive: {
//     color: COLORS.primary,
//   },
//   formContainer: {
//     backgroundColor: COLORS.white,
//     borderRadius: 20,
//     padding: 25,
//     shadowColor: '#000',
//     shadowOffset: {
//       width: 0,
//       height: 2,
//     },
//     shadowOpacity: 0.1,
//     shadowRadius: 3.84,
//     elevation: 5,
//     marginBottom: 20,
//   },
//   inputGroup: {
//     marginBottom: 20,
//   },
//   label: {
//     fontSize: 16,
//     fontWeight: '600',
//     color: COLORS.dark,
//     marginBottom: 8,
//   },
//   input: {
//     backgroundColor: COLORS.light,
//     borderRadius: 12,
//     paddingHorizontal: 16,
//     paddingVertical: 14,
//     fontSize: 16,
//     color: COLORS.dark,
//     borderWidth: 1,
//     borderColor: COLORS.lightGray,
//   },
//   inputError: {
//     borderColor: COLORS.error,
//   },
//   errorText: {
//     color: COLORS.error,
//     fontSize: 14,
//     marginTop: 5,
//   },
//   passwordContainer: {
//     position: 'relative',
//   },
//   passwordInput: {
//     paddingRight: 50,
//   },
//   eyeButton: {
//     position: 'absolute',
//     right: 16,
//     top: 14,
//   },
//   eyeIcon: {
//     fontSize: 20,
//   },
//   forgotPassword: {
//     alignSelf: 'flex-end',
//     marginBottom: 25,
//   },
//   forgotPasswordText: {
//     color: COLORS.primary,
//     fontSize: 14,
//     fontWeight: '600',
//   },
//   loginButton: {
//     backgroundColor: COLORS.primary,
//     borderRadius: 12,
//     paddingVertical: 16,
//     alignItems: 'center',
//     marginBottom: 20,
//   },
//   loginButtonDisabled: {
//     backgroundColor: COLORS.gray,
//     opacity: 0.6,
//   },
//   loginButtonText: {
//     color: COLORS.white,
//     fontSize: 18,
//     fontWeight: 'bold',
//   },
//   divider: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 20,
//   },
//   dividerLine: {
//     flex: 1,
//     height: 1,
//     backgroundColor: COLORS.lightGray,
//   },
//   dividerText: {
//     color: COLORS.gray,
//     paddingHorizontal: 10,
//     fontSize: 14,
//   },
//   registerContainer: {
//     flexDirection: 'row',
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginBottom: 15,
//   },
//   registerText: {
//     color: COLORS.gray,
//     fontSize: 16,
//   },
//   registerLink: {
//     color: COLORS.primary,
//     fontSize: 16,
//     fontWeight: 'bold',
//   },
//   switchModeContainer: {
//     alignItems: 'center',
//     padding: 10,
//   },
//   switchModeText: {
//     color: COLORS.secondary,
//     fontSize: 14,
//     fontWeight: '600',
//   },
//   demoContainer: {
//     backgroundColor: COLORS.light,
//     borderRadius: 12,
//     padding: 15,
//     borderLeftWidth: 4,
//     borderLeftColor: COLORS.info,
//   },
//   demoTitle: {
//     fontSize: 14,
//     fontWeight: 'bold',
//     color: COLORS.dark,
//     marginBottom: 5,
//   },
//   demoText: {
//     fontSize: 12,
//     color: COLORS.gray,
//     marginBottom: 2,
//   },
//   demoNote: {
//     fontSize: 11,
//     color: COLORS.warning,
//     fontStyle: 'italic',
//     marginTop: 5,
//   },
// });

// export default LoginScreen;

import React, { useState, useContext } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { AuthContext } from '../context/AuthContext';
import { COLORS } from '../utils/constants';

const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isAdminLogin, setIsAdminLogin] = useState(false);

  const { login, loading } = useContext(AuthContext);

  const validateForm = () => {
    const newErrors = {};

    if (!email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(email))
      newErrors.email = 'Enter a valid email address';

    if (!password) newErrors.password = 'Password is required';
    else if (password.length < 6)
      newErrors.password = 'Password must be at least 6 characters long';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    if (!validateForm()) return;

    try {
      const result = await login(email, password);

      if (result.success) {
        if (isAdminLogin && result.user.role !== 'admin') {
          Alert.alert(
            'Access Denied',
            'This account does not have admin privileges.'
          );
          return;
        }
      } else {
        Alert.alert('Login Failed', result.message || 'Invalid credentials');
      }
    } catch (err) {
      console.error('Login error:', err);
      Alert.alert('Error', 'Something went wrong. Please try again.');
    }
  };

  const toggleLoginMode = () => {
    setIsAdminLogin(!isAdminLogin);
    setEmail('');
    setPassword('');
    setErrors({});
  };

  return (
    <KeyboardAvoidingView
      style={styles.safeArea}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scrollContainer}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>
            {isAdminLogin ? 'Admin Portal' : 'Welcome Back'}
          </Text>
          <Text style={styles.subtitle}>
            {isAdminLogin
              ? 'Sign in to admin dashboard'
              : 'Sign in to your account'}
          </Text>
        </View>

        {/* Logo Section */}
        <View style={styles.logoContainer}>
          <Text style={styles.logo}>{isAdminLogin ? '👨‍💼' : '👨‍⚕️'}</Text>
          <Text style={styles.appName}>CareTaker</Text>
          <Text style={styles.modeText}>
            {isAdminLogin ? 'Admin Mode' : 'User Mode'}
          </Text>
        </View>

        {/* Mode Toggle */}
        <View style={styles.modeToggleContainer}>
          <TouchableOpacity
            style={[styles.modeButton, !isAdminLogin && styles.activeButton]}
            onPress={() => setIsAdminLogin(false)}
          >
            <Text
              style={[
                styles.modeButtonText,
                !isAdminLogin && styles.activeButtonText,
              ]}
            >
              User Login
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.modeButton, isAdminLogin && styles.activeButton]}
            onPress={() => setIsAdminLogin(true)}
          >
            <Text
              style={[
                styles.modeButtonText,
                isAdminLogin && styles.activeButtonText,
              ]}
            >
              Admin Login
            </Text>
          </TouchableOpacity>
        </View>

        {/* Card Form */}
        <View style={styles.card}>
          {/* Email */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Email Address</Text>
            <TextInput
              style={[styles.input, errors.email && styles.inputError]}
              placeholder="Enter your email"
              value={email}
              onChangeText={text => {
                setEmail(text);
                if (errors.email) setErrors(prev => ({ ...prev, email: '' }));
              }}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            {errors.email && (
              <Text style={styles.errorText}>{errors.email}</Text>
            )}
          </View>

          {/* Password */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Password</Text>
            <View style={styles.passwordContainer}>
              <TextInput
                style={[styles.input, errors.password && styles.inputError]}
                placeholder="Enter your password"
                value={password}
                secureTextEntry={!showPassword}
                onChangeText={text => {
                  setPassword(text);
                  if (errors.password)
                    setErrors(prev => ({ ...prev, password: '' }));
                }}
                autoCapitalize="none"
              />
              <TouchableOpacity
                style={styles.eyeButton}
                onPress={() => setShowPassword(!showPassword)}
              >
                <Text style={styles.eyeIcon}>
                  {showPassword ? '👁️' : '👁️‍🗨️'}
                </Text>
              </TouchableOpacity>
            </View>
            {errors.password && (
              <Text style={styles.errorText}>{errors.password}</Text>
            )}
          </View>

          {/* Forgot Password */}
          <TouchableOpacity
            style={styles.forgotPassword}
            onPress={() =>
              Alert.alert(
                'Forgot Password',
                'Please contact support to reset your password.'
              )
            }
          >
            <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
          </TouchableOpacity>

          {/* Login Button */}
          <TouchableOpacity
            style={[styles.button, loading && styles.buttonDisabled]}
            onPress={handleLogin}
            disabled={loading}
          >
            <Text style={styles.buttonText}>
              {loading
                ? isAdminLogin
                  ? 'Signing In as Admin...'
                  : 'Signing In...'
                : isAdminLogin
                ? 'Sign In as Admin'
                : 'Sign In'}
            </Text>
          </TouchableOpacity>

          {/* Register Link (User Only) */}
          {!isAdminLogin && (
            <TouchableOpacity
              style={styles.registerContainer}
              onPress={() => navigation.navigate('Register')}
            >
              <Text style={styles.registerText}>
                Don’t have an account?{' '}
                <Text style={styles.link}>Sign Up</Text>
              </Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Switch Mode */}
        <TouchableOpacity style={styles.switchMode} onPress={toggleLoginMode}>
          <Text style={styles.switchModeText}>
            {isAdminLogin
              ? 'Are you a user? Switch to user login'
              : 'Are you an admin? Switch to admin login'}
          </Text>
        </TouchableOpacity>

        {/* Demo Info */}
        <View style={styles.demoContainer}>
          <Text style={styles.demoTitle}>
            {isAdminLogin ? 'Admin Demo:' : 'User Demo:'}
          </Text>
          <Text style={styles.demoText}>
            Email: {isAdminLogin ? 'admin@example.com' : 'user@example.com'}
          </Text>
          <Text style={styles.demoText}>
            Password: {isAdminLogin ? 'admin123' : 'password123'}
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.light,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 25,
    paddingVertical: 40,
  },
  header: {
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  subtitle: {
    fontSize: 15,
    color: COLORS.gray,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 25,
  },
  logo: {
    fontSize: 70,
  },
  appName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  modeText: {
    fontSize: 15,
    color: COLORS.secondary,
    fontWeight: '600',
  },
  modeToggleContainer: {
    flexDirection: 'row',
    backgroundColor: COLORS.lightGray,
    borderRadius: 10,
    padding: 5,
    marginBottom: 20,
  },
  modeButton: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 10,
    borderRadius: 8,
  },
  activeButton: {
    backgroundColor: COLORS.white,
    elevation: 3,
  },
  modeButtonText: {
    color: COLORS.gray,
    fontWeight: '600',
  },
  activeButtonText: {
    color: COLORS.primary,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      android: {
        elevation: 3,
      },
      web: {
        boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
      },
    }),
  },
  inputContainer: {
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.dark,
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.gray,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    backgroundColor: '#f9f9f9',
  },
  inputError: {
    borderColor: COLORS.error,
  },
  errorText: {
    color: COLORS.error,
    fontSize: 12,
    marginTop: 3,
  },
  passwordContainer: {
    position: 'relative',
  },
  eyeButton: {
    position: 'absolute',
    right: 12,
    top: 10,
  },
  eyeIcon: {
    fontSize: 20,
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    marginBottom: 20,
  },
  forgotPasswordText: {
    color: COLORS.primary,
    fontWeight: '600',
  },
  button: {
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 16,
  },
  registerContainer: {
    marginTop: 15,
    alignItems: 'center',
  },
  registerText: {
    color: COLORS.gray,
    fontSize: 14,
  },
  link: {
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  switchMode: {
    alignItems: 'center',
    marginTop: 10,
  },
  switchModeText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.secondary,
  },
  demoContainer: {
    backgroundColor: COLORS.light,
    borderLeftColor: COLORS.info,
    borderLeftWidth: 4,
    padding: 12,
    borderRadius: 10,
    marginTop: 20,
  },
  demoTitle: {
    fontWeight: 'bold',
    color: COLORS.dark,
    marginBottom: 4,
  },
  demoText: {
    color: COLORS.gray,
    fontSize: 12,
  },
});

export default LoginScreen;
