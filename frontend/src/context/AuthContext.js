// // src/context/AuthContext.js
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { createContext, useEffect, useState } from 'react';
// import { authAPI } from '../services/api';

// export const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [isLoading, setIsLoading] = useState(false);
//   const [userToken, setUserToken] = useState(null);
//   const [userData, setUserData] = useState(null);

//   useEffect(() => {
//     const checkUser = async () => {
//       try {
//         const token = await AsyncStorage.getItem('token');
//         const userData = await AsyncStorage.getItem('user');
//         if (token && userData) {
//           setUser(JSON.parse(userData));
//         }
//       } catch (err) {
//         console.error('Error checking user:', err);
//       } finally {
//         setLoading(false);
//       }
//     };
//     checkUser();
//   }, []);

//   const login = async (email, password, isAdmin = false) => {
//     try {
//       const response = isAdmin
//         ? await authAPI.adminLogin({ email, password })
//         : await authAPI.login({ email, password });

//       const { token, user: userData } = response.data;

//       await AsyncStorage.setItem('token', token);
//       await AsyncStorage.setItem('user', JSON.stringify(userData));
//       setUser(userData);

//       return { success: true };
//     } catch (error) {
//       console.error('Login error:', error.response?.data || error.message);
//       return {
//         success: false,
//         message: error.response?.data?.message || 'Login failed',
//       };
//     }
//   };

//   const register = async (userData) => {
//     try {
//       setIsLoading(true);
//       console.log('🔄 Starting registration process');

//       const response = await authAPI.register(userData);
//       console.log('📥 Registration response:', response);

//       if (response.success) {
//         // Clear any existing auth data
//         await AsyncStorage.removeItem('token');
//         await AsyncStorage.removeItem('user');
        
//         return { 
//           success: true,
//           message: 'Registration successful'
//         };
//       }

//       return {
//         success: false,
//         message: response.message || 'Registration failed'
//       };
//     } catch (error) {
//       console.error('❌ Registration error:', error);
//       return {
//         success: false,
//         message: 'Registration failed. Please try again.'
//       };
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const logout = async () => {
//     try {
//       await AsyncStorage.removeItem('token');
//       await AsyncStorage.removeItem('user');
//       setUser(null);
//     } catch (error) {
//       console.error('Logout error:', error);
//     }
//   };

//   return (
//     <AuthContext.Provider value={{ 
//       user, 
//       loading, 
//       isLoading, 
//       userToken, 
//       userData, 
//       login, 
//       register, 
//       logout 
//     }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };








// import axios from "axios";
// import { createContext, useState } from "react";

// export const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);

//   const register = async (userData) => {
//     try {
//       const res = await axios.post("http://localhost:5000/api/auth/register", userData);

//       return res.data;
//     } catch (err) {
//       console.error("Register Error:", err.response?.data || err.message);
//       return err.response?.data || { success: false, message: "Something went wrong" };
//     }
//   };

//   return (
//     <AuthContext.Provider value={{ register, user, setUser }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };










//mano


// import axios from "axios";
// import { createContext, useState } from "react";

// export const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(false);

//   // Configure axios base URL and credentials
//   const API = axios.create({
//     baseURL: "http://localhost:5000/api",
//     withCredentials: true,
//   });

// const register = async (userData) => {
//   try {
//     setLoading(true);
//     console.log("🔄 Sending registration request to backend:", { 
//       ...userData, 
//       password: '•'.repeat(userData.password?.length || 0) 
//     });

//     const res = await API.post("/auth/register", userData);
    
//     console.log("✅ Registration response from backend:", { 
//       success: res.data.success,
//       message: res.data.message,
//       user: res.data.user 
//     });
    
//     if (res.data.success) {
//       setUser(res.data.user);
//       if (res.data.token) {
//         localStorage.setItem('token', res.data.token);
//         console.log("🔐 Token stored successfully");
//       }
//     } else {
//       console.log("❌ Backend returned failure:", res.data);
//     }
    
//     return res.data;
//   } catch (err) {
//     console.error("❌ Register API Error:", {
//       status: err.response?.status,
//       data: err.response?.data,
//       message: err.message,
//       requestData: {
//         ...userData,
//         password: '•'.repeat(userData.password?.length || 0)
//       }
//     });
    
//     return err.response?.data || { 
//       success: false, 
//       message: "Network error. Please try again." 
//     };
//   } finally {
//     setLoading(false);
//   }
// };

//   const login = async (email, password, isAdmin = false) => {
//     try {
//       setLoading(true);
//       console.log("🔄 Sending login request:", { email, isAdmin });

//       const res = await API.post("/auth/login", { 
//         email, 
//         password,
//         role: isAdmin ? "admin" : "user" 
//       });
      
//       console.log("✅ Login response:", res.data);
      
//       if (res.data.success) {
//         setUser(res.data.user);
//         // Store token in localStorage for persistent auth
//         if (res.data.token) {
//           localStorage.setItem('token', res.data.token);
//         }
//       }
      
//       return res.data;
//     } catch (err) {
//       console.error("❌ Login Error:", {
//         status: err.response?.status,
//         data: err.response?.data,
//         message: err.message
//       });
      
//       return err.response?.data || { 
//         success: false, 
//         message: "Network error. Please try again." 
//       };
//     } finally {
//       setLoading(false);
//     }
//   };

//   const logout = () => {
//     setUser(null);
//     localStorage.removeItem('token');
//   };

//   return (
//     <AuthContext.Provider value={{ 
//       register, 
//       login, 
//       logout,
//       user, 
//       setUser,
//       loading 
//     }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };






// src/context/AuthContext.js
import axios from "axios";
import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Configure axios base URL - IMPORTANT: Use your actual backend URL
  const API = axios.create({
    baseURL: "http://localhost:5000/api",
    withCredentials: true, // This is crucial for cookies
  });

  // Check for existing auth on app start
  useEffect(() => {
    checkExistingAuth();
  }, []);

  const checkExistingAuth = async () => {
    try {
      console.log("🔍 Checking existing authentication...");
      
      // Try to get user data using the /me endpoint
      const res = await API.get("/auth/me");
      
      if (res.data.success) {
        setUser(res.data.user);
        setIsAuthenticated(true);
        console.log("✅ Existing user session found:", res.data.user.name);
      }
    } catch (error) {
      console.log("❌ No valid session:", error.response?.data?.message || "Not authenticated");
      setUser(null);
      setIsAuthenticated(false);
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData) => {
    try {
      setLoading(true);
      console.log("🔄 Sending registration request:", { 
        name: userData.name,
        email: userData.email,
        phone: userData.phone,
        city: userData.city
      });

      const res = await API.post("/auth/register", userData);
      
      console.log("✅ Registration response:", { 
        success: res.data.success,
        message: res.data.message,
        user: res.data.user 
      });
      
      if (res.data.success) {
        // Set user state after successful registration
        setUser(res.data.user);
        setIsAuthenticated(true);
        console.log("✅ User registered and logged in:", res.data.user.name);
      }
      
      return res.data;
    } catch (err) {
      console.error("❌ Register API Error:", {
        status: err.response?.status,
        message: err.response?.data?.message || err.message
      });
      
      return err.response?.data || { 
        success: false, 
        message: "Network error. Please try again." 
      };
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      setLoading(true);
      console.log("🔄 Sending login request:", { email });

      const res = await API.post("/auth/login", { 
        email, 
        password
      });
      
      console.log("✅ Login response received:", { 
        success: res.data.success,
        message: res.data.message,
        user: res.data.user 
      });
      
      if (res.data.success) {
        // Set user and authentication state
        setUser(res.data.user);
        setIsAuthenticated(true);
        console.log("✅ User authenticated successfully:", res.data.user.name);
        return { success: true, user: res.data.user };
      } else {
        console.log("❌ Login failed:", res.data.message);
        return { success: false, message: res.data.message };
      }
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message || "Network error";
      console.error("❌ Login API Error:", {
        status: err.response?.status,
        message: errorMessage
      });
      
      return { 
        success: false, 
        message: errorMessage 
      };
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      // If you have a logout endpoint, call it here
      // await API.post("/auth/logout");
    } catch (error) {
      console.log("Logout API error:", error);
    } finally {
      setUser(null);
      setIsAuthenticated(false);
      console.log("🚪 User logged out successfully");
    }
  };

  const updateUser = (userData) => {
    setUser(prev => ({ ...prev, ...userData }));
  };

  return (
    <AuthContext.Provider value={{ 
      register, 
      login, 
      logout,
      user, 
      setUser: updateUser,
      loading,
      setLoading,
      isAuthenticated,
      setIsAuthenticated,
      API
    }}>
      {children}
    </AuthContext.Provider>
  );
};