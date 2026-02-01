import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface User {
  _id: string;
  name: string;
  email: string;
  isAdmin?: boolean;
  role?: 'user' | 'admin';
  isActive?: boolean;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;
}

const getStoredUser = () => {
  try {
    const userInfo = localStorage.getItem('userInfo');
    if (!userInfo) return null;

    const user = JSON.parse(userInfo);
    // Ensure role is set based on isAdmin for backward compatibility
    if (!user.role && user.isAdmin !== undefined) {
      user.role = user.isAdmin ? 'admin' : 'user';
    }
    // Default to 'user' role if no role is set
    if (!user.role) {
      user.role = 'user';
    }
    return user as User;
  } catch (error) {
    console.error('Error parsing stored user info:', error);
    localStorage.removeItem('userInfo');
    return null;
  }
};

const initialState: AuthState = {
  user: getStoredUser(),
  token: localStorage.getItem('token'),
  isLoading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    loginSuccess: (state, action: PayloadAction<{ user: User; token: string }>) => {
      state.isLoading = false;
      const user = action.payload.user;
      // Map isAdmin to role for consistency
      const userWithRole = {
        ...user,
        role: user.isAdmin ? 'admin' : (user.role || 'user')
      };
      state.user = userWithRole;
      state.token = action.payload.token;
      localStorage.setItem('token', action.payload.token);
      localStorage.setItem('userInfo', JSON.stringify(userWithRole));
    },
    loginFailure: (state, action: PayloadAction<string>) => {
      state.isLoading = false;
      state.error = action.payload;
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      localStorage.removeItem('token');
      localStorage.removeItem('userInfo');
    },
    updateProfile: (state, action: PayloadAction<User>) => {
      state.user = action.payload;
      localStorage.setItem('userInfo', JSON.stringify(action.payload));
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const { loginStart, loginSuccess, loginFailure, logout, updateProfile, clearError } = authSlice.actions;
export default authSlice.reducer;
