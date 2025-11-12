// Change this to your computer's IP address when testing on physical device
// For iOS simulator use: http://localhost:5000
// For Android emulator use: http://10.0.2.2:5000
// For physical device use: http://YOUR_IP_ADDRESS:5000

export const API_URL = 'http://10.1.50.37:5000/api';


// src/utils/constants.js
export const COLORS = {
  primary: '#007AFF',
  secondary: '#5856D6',
  success: '#34C759',
  error: '#FF3B30',
  warning: '#FF9500',
  info: '#5AC8FA',
  dark: '#1C1C1E',
  gray: '#8E8E93',
  lightGray: '#C7C7CC',
  light: '#F2F2F7',
  white: '#FFFFFF',
};

export const SPECIALIZATIONS = [
  { label: 'Child Care', value: 'child-care' },
  { label: 'Elderly Care', value: 'elderly-care' },
  { label: 'Both', value: 'both' }
];

export const BOOKING_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  IN_PROGRESS: 'in-progress',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled'
};