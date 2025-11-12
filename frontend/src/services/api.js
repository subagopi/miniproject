// import AsyncStorage from '@react-native-async-storage/async-storage';
// import axios from 'axios';
// import { API_URL } from '../utils/constants';

// // Create a shared axios instance
// const api = axios.create({
//   baseURL: API_URL,
//   timeout: 15000,
//   headers: {
//     'Content-Type': 'application/json',
//     Accept: 'application/json',
//   },
// });

// // Automatically attach token if available
// api.interceptors.request.use(
//   async (config) => {
//     try {
//       const token = await AsyncStorage.getItem('token');
//       if (token) {
//         config.headers.Authorization = `Bearer ${token}`;
//       }
//     } catch (err) {
//       console.error('⚠️ Token read error:', err);
//     }
//     return config;
//   },
//   (error) => Promise.reject(error)
// );

// // Centralized error handler
// api.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     console.error('❌ API Error:', error.response?.data || error.message);
//     return Promise.reject(error);
//   }
// );

// // AUTH API ENDPOINTS
// export const authAPI = {
//   login: async (data) => {
//     try {
//       const response = await api.post('/auth/login', data);
//       return response;
//     } catch (error) {
//       throw error.response?.data || error;
//     }
//   },

//   adminLogin: async (data) => {
//     try {
//       const response = await api.post('/auth/admin-login', data);
//       return response;
//     } catch (error) {
//       throw error.response?.data || error;
//     }
//   },

//   register: async (data) => {
//     try {
//       // Debug log for payload
//       console.log('🔄 Registration payload:', {
//         name: data.name,
//         email: data.email,
//         password: '[HIDDEN]',
//         phone: data.phone,
//         address: data.address,
//         role: 'user'
//       });

//       const payload = {
//         name: data.name.trim(),
//         email: data.email.trim().toLowerCase(),
//         password: data.password,
//         phone: data.phone.trim(),
//         address: { city: data.address.city.trim() },
//         role: 'user'
//       };

//       const response = await api.post('/auth/register', payload);

//       // Debug log for response
//       console.log('📦 Registration API response:', response);

//       // Check for success and user object
//       if ((response.status === 201 || response.status === 200) && response.data?.success) {
//         if (response.data.user?._id) {
//           console.log('✅ User saved in MongoDB:', response.data.user._id);
//         } else {
//           console.warn('⚠️ Success but no user ID returned:', response.data);
//         }
//         return { success: true, data: response.data };
//       } else {
//         console.error('❌ Registration failed:', response.data);
//         throw new Error(response.data.message || 'Registration failed');
//       }
//     } catch (error) {
//       // Log full error object for backend debugging
//       console.error('❌ Registration error:', error);
//       return {
//         success: false,
//         message: error.response?.data?.message || error.message
//       };
//     }
//   }
// };

// export default api;











import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { API_URL } from '../utils/constants';

/**
 * ✅ Example:
 * In `utils/constants.js`, set:
 * export const API_URL = "http://localhost:5000/api";
 *
 * ⚠️ If using Expo Go on a physical device:
 * Replace with your computer’s LAN IP:
 * export const API_URL = "http://192.168.29.105:5000/api";
 */

// Create shared axios instance
const api = axios.create({
  baseURL: API_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// ✅ Attach token automatically if available
api.interceptors.request.use(
  async (config) => {
    try {
      const token = await AsyncStorage.getItem('token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      console.log('📤 Request:', config.method?.toUpperCase(), `${config.baseURL}${config.url}`);
    } catch (err) {
      console.error('⚠️ Token read error:', err);
    }
    return config;
  },
  (error) => {
    console.error('⚠️ Request setup error:', error.message);
    return Promise.reject(error);
  }
);

// ✅ Centralized error logging
api.interceptors.response.use(
  (response) => {
    console.log('✅ Response:', response.status, response.data);
    return response;
  },
  (error) => {
    if (error.response) {
      console.error('❌ API Error Response:', {
        status: error.response.status,
        data: error.response.data,
      });
    } else {
      console.error('❌ Network/Timeout Error:', error.message);
    }
    return Promise.reject(error);
  }
);

// ✅ AUTH ENDPOINTS
export const authAPI = {
  // 🔹 User Login
  login: async (data) => {
    try {
      const response = await api.post('/auth/login', data);
      return response.data;
    } catch (error) {
      console.error('❌ Login error:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Login failed',
      };
    }
  },

  // 🔹 Admin Login
  adminLogin: async (data) => {
    try {
      const response = await api.post('/auth/admin-login', data);
      return response.data;
    } catch (error) {
      console.error('❌ Admin login error:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Admin login failed',
      };
    }
  },

  // 🔹 User Registration
  register: async (data) => {
    try {
      console.log('📝 Starting registration process...');
      console.log('📦 Received form data:', { ...data, password: '[HIDDEN]' });

      const payload = {
        name: data.name?.trim(),
        email: data.email?.trim().toLowerCase(),
        password: data.password,
        phone: data.phone?.trim(),
        address: { city: data.city?.trim() },
        role: 'user',
      };

      console.log('🔄 Sending payload to backend:', payload);

      const response = await api.post('/auth/register', payload);
      console.log('📩 Registration API response:', response.data);

      if ((response.status === 201 || response.status === 200) && response.data?.success) {
        if (response.data.user?._id) {
          console.log('✅ User saved in MongoDB:', response.data.user._id);
        }
        return { success: true, data: response.data };
      } else {
        console.error('⚠️ Registration failed:', response.data);
        return {
          success: false,
          message: response.data.message || 'Registration failed',
        };
      }
    } catch (error) {
      console.error('❌ Registration error:', error);
      return {
        success: false,
        message: error.response?.data?.message || error.message || 'Something went wrong',
      };
    }
  },
};

export default api;
