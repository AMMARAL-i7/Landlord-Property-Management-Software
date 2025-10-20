import api from './api';

// Register new user
export const register = async (userData) => {
  try {
    const response = await api.post('/auth/register', userData);
    
    if (response.data.success && response.data.token) {
      // Save token and user to localStorage
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
    }
    
    return response.data;
  } catch (error) {
    throw error.response?.data || { success: false, message: 'Registration failed' };
  }
};

// Login user
export const login = async (credentials) => {
  try {
    const response = await api.post('/auth/login', credentials);
    
    if (response.data.success && response.data.token) {
      // Save token and user to localStorage
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
    }
    
    return response.data;
  } catch (error) {
    throw error.response?.data || { success: false, message: 'Login failed' };
  }
};

// Logout user
export const logout = async () => {
  try {
    await api.post('/auth/logout');
    
    // Clear localStorage
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    
    return { success: true, message: 'Logout successful' };
  } catch (error) {
    // Clear localStorage even if API call fails
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    throw error.response?.data || { success: false, message: 'Logout failed' };
  }
};

// Get current user profile
export const getProfile = async () => {
  try {
    const response = await api.get('/auth/me');
    
    if (response.data.success && response.data.user) {
      // Update user in localStorage
      localStorage.setItem('user', JSON.stringify(response.data.user));
    }
    
    return response.data;
  } catch (error) {
    throw error.response?.data || { success: false, message: 'Failed to get profile' };
  }
};

// Get current logged in user (alias for getProfile)
export const getCurrentUser = async () => {
  return await getProfile();
};

// Update user profile
export const updateProfile = async (userData) => {
  try {
    const response = await api.put('/auth/profile', userData);
    
    if (response.data.success && response.data.user) {
      // Update user in localStorage
      localStorage.setItem('user', JSON.stringify(response.data.user));
    }
    
    return response.data;
  } catch (error) {
    throw error.response?.data || { success: false, message: 'Failed to update profile' };
  }
};

// Change password
export const changePassword = async (passwordData) => {
  try {
    const response = await api.put('/auth/change-password', passwordData);
    return response.data;
  } catch (error) {
    throw error.response?.data || { success: false, message: 'Failed to change password' };
  }
};

// Forgot password
export const forgotPassword = async (email) => {
  try {
    const response = await api.post('/auth/forgot-password', { email });
    return response.data;
  } catch (error) {
    throw error.response?.data || { success: false, message: 'Failed to send reset email' };
  }
};

// Reset password
export const resetPassword = async (token, newPassword) => {
  try {
    const response = await api.put(`/auth/reset-password/${token}`, { password: newPassword });
    return response.data;
  } catch (error) {
    throw error.response?.data || { success: false, message: 'Failed to reset password' };
  }
};

// Check if user is authenticated
export const isAuthenticated = () => {
  const token = localStorage.getItem('token');
  const user = localStorage.getItem('user');
  return !!(token && user);
};

// Get stored user from localStorage
export const getStoredUser = () => {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
};

// Get stored token from localStorage
export const getStoredToken = () => {
  return localStorage.getItem('token');
};
