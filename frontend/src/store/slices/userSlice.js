import { createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { toast } from "react-toastify";

const API = import.meta.env.VITE_API_URL;

const userSlice = createSlice({
  name: "user",
  initialState: {
    loading: false,
    isAuthenticated: false,
    user: {},
    leaderboard: [],
    otpSent: false,
    registrationUserId: null,
    watchlist: [],
  },
  reducers: {
    registerRequest(state) { state.loading = true; state.isAuthenticated = false; state.user = {}; },
    registerSuccess(state, action) { state.loading = false; state.otpSent = true; state.registrationUserId = action.payload.userId; },
    registerFailed(state) { state.loading = false; state.isAuthenticated = false; state.user = {}; state.otpSent = false; state.registrationUserId = null; },
    verifyOTPRequest(state) { state.loading = true; },
    verifyOTPSuccess(state, action) { state.loading = false; state.isAuthenticated = true; state.user = action.payload.user; state.otpSent = false; state.registrationUserId = null; },
    verifyOTPFailed(state) { state.loading = false; state.isAuthenticated = false; },
    loginRequest(state) { state.loading = true; state.isAuthenticated = false; state.user = {}; },
    loginSuccess(state, action) { state.loading = false; state.isAuthenticated = true; state.user = action.payload.user; },
    loginFailed(state) { state.loading = false; state.isAuthenticated = false; state.user = {}; },
    fetchUserRequest(state) { state.loading = true; state.isAuthenticated = false; state.user = {}; },
    fetchUserSuccess(state, action) { state.loading = false; state.isAuthenticated = true; state.user = action.payload; },
    fetchUserFailed(state) { state.loading = false; state.isAuthenticated = false; state.user = {}; },
    logoutSuccess(state) { state.isAuthenticated = false; state.user = {}; },
    logoutFailed(state) { state.loading = false; },
    fetchLeaderboardRequest(state) { state.loading = true; state.leaderboard = []; },
    fetchLeaderboardSuccess(state, action) { state.loading = false; state.leaderboard = action.payload; },
    fetchLeaderboardFailed(state) { state.loading = false; state.leaderboard = []; },
    updateProfileRequest(state) { state.loading = true; },
    updateProfileSuccess(state, action) { state.loading = false; state.user = action.payload; },
    updateProfileFailed(state) { state.loading = false; },
    fetchWatchlistRequest(state) { state.loading = true; },
    fetchWatchlistSuccess(state, action) { state.loading = false; state.watchlist = action.payload; },
    fetchWatchlistFailed(state) { state.loading = false; },
    toggleWatchlistRequest(state) { state.loading = true; },
    toggleWatchlistSuccess(state, action) { state.loading = false; state.watchlist = action.payload; },
    toggleWatchlistFailed(state) { state.loading = false; },
    clearAllErrors(state) { state.loading = false; },
  },
});

export const register = (data) => async (dispatch) => {
  dispatch(userSlice.actions.registerRequest());
  try {
    const response = await axios.post(`${API}/api/v1/user/register`, data, {
      withCredentials: true, headers: { "Content-Type": "multipart/form-data" },
    });
    dispatch(userSlice.actions.registerSuccess(response.data));
    toast.success(response.data.message);
    dispatch(userSlice.actions.clearAllErrors());
  } catch (error) {
    dispatch(userSlice.actions.registerFailed());
    toast.error(error.response?.data?.message || "Registration failed.");
    dispatch(userSlice.actions.clearAllErrors());
  }
};

export const login = (data) => async (dispatch) => {
  dispatch(userSlice.actions.loginRequest());
  try {
    const response = await axios.post(`${API}/api/v1/user/login`, data, {
      withCredentials: true, headers: { "Content-Type": "application/json" },
    });
    dispatch(userSlice.actions.loginSuccess(response.data));
    toast.success(response.data.message);
    dispatch(userSlice.actions.clearAllErrors());
  } catch (error) {
    dispatch(userSlice.actions.loginFailed());
    toast.error(error.response?.data?.message || "Login failed.");
    dispatch(userSlice.actions.clearAllErrors());
  }
};

export const verifyOTP = (data) => async (dispatch) => {
  dispatch(userSlice.actions.verifyOTPRequest());
  try {
    const response = await axios.post(`${API}/api/v1/user/verify-otp`, data, {
      withCredentials: true, headers: { "Content-Type": "application/json" },
    });
    dispatch(userSlice.actions.verifyOTPSuccess(response.data));
    toast.success(response.data.message);
    dispatch(userSlice.actions.clearAllErrors());
  } catch (error) {
    dispatch(userSlice.actions.verifyOTPFailed());
    toast.error(error.response?.data?.message || "Verification failed.");
    dispatch(userSlice.actions.clearAllErrors());
  }
};

export const logout = () => async (dispatch) => {
  try {
    const response = await axios.get(`${API}/api/v1/user/logout`, { withCredentials: true });
    dispatch(userSlice.actions.logoutSuccess());
    toast.success(response.data.message);
    dispatch(userSlice.actions.clearAllErrors());
  } catch (error) {
    if (error.response?.data?.message === "User not authenticated.") {
      dispatch(userSlice.actions.logoutSuccess());
    } else {
      dispatch(userSlice.actions.logoutFailed());
      toast.error(error.response?.data?.message || "Logout failed.");
    }
    dispatch(userSlice.actions.clearAllErrors());
  }
};

export const fetchUser = () => async (dispatch) => {
  dispatch(userSlice.actions.fetchUserRequest());
  try {
    const response = await axios.get(`${API}/api/v1/user/me`, { withCredentials: true });
    dispatch(userSlice.actions.fetchUserSuccess(response.data.user));
    dispatch(userSlice.actions.clearAllErrors());
  } catch (error) {
    dispatch(userSlice.actions.fetchUserFailed());
    dispatch(userSlice.actions.clearAllErrors());
  }
};

export const fetchLeaderboard = () => async (dispatch) => {
  dispatch(userSlice.actions.fetchLeaderboardRequest());
  try {
    const response = await axios.get(`${API}/api/v1/user/leaderboard`, { withCredentials: true });
    dispatch(userSlice.actions.fetchLeaderboardSuccess(response.data.leaderboard));
    dispatch(userSlice.actions.clearAllErrors());
  } catch (error) {
    dispatch(userSlice.actions.fetchLeaderboardFailed());
    dispatch(userSlice.actions.clearAllErrors());
  }
};

export const updateProfile = (formData) => async (dispatch) => {
  dispatch(userSlice.actions.updateProfileRequest());
  try {
    const response = await axios.put(`${API}/api/v1/user/update/profile`, formData, {
      withCredentials: true, headers: { "Content-Type": "multipart/form-data" },
    });
    dispatch(userSlice.actions.updateProfileSuccess(response.data.user));
    toast.success(response.data.message);
    dispatch(userSlice.actions.clearAllErrors());
  } catch (error) {
    dispatch(userSlice.actions.updateProfileFailed());
    toast.error(error.response?.data?.message || "Failed to update profile.");
    dispatch(userSlice.actions.clearAllErrors());
  }
};

export const changePassword = (data) => async (dispatch) => {
  try {
    const response = await axios.put(`${API}/api/v1/user/password/change`, data, {
      withCredentials: true, headers: { "Content-Type": "application/json" },
    });
    toast.success(response.data.message || "Password changed successfully.");
    return true;
  } catch (error) {
    toast.error(error.response?.data?.message || "Failed to change password.");
    return false;
  }
};

export const forgotPassword = (email) => async () => {
  try {
    const response = await axios.post(`${API}/api/v1/user/password/forgot`, { email }, {
      withCredentials: true, headers: { "Content-Type": "application/json" },
    });
    toast.success(response.data.message);
    return response.data;
  } catch (error) {
    toast.error(error.response?.data?.message || "Failed to send reset OTP.");
    throw error;
  }
};

export const resetPassword = (data) => async () => {
  try {
    const response = await axios.post(`${API}/api/v1/user/password/reset`, data, {
      withCredentials: true, headers: { "Content-Type": "application/json" },
    });
    toast.success(response.data.message);
    return response.data;
  } catch (error) {
    toast.error(error.response?.data?.message || "Password reset failed.");
    throw error;
  }
};

export const fetchWatchlist = () => async (dispatch) => {
  dispatch(userSlice.actions.fetchWatchlistRequest());
  try {
    const response = await axios.get(`${API}/api/v1/user/watchlist`, { withCredentials: true });
    dispatch(userSlice.actions.fetchWatchlistSuccess(response.data.watchlist));
  } catch (error) {
    dispatch(userSlice.actions.fetchWatchlistFailed());
  }
};

export const toggleWatchlistAction = (id) => async (dispatch) => {
  dispatch(userSlice.actions.toggleWatchlistRequest());
  try {
    const response = await axios.post(`${API}/api/v1/user/watchlist/toggle/${id}`, {}, { withCredentials: true });
    dispatch(userSlice.actions.toggleWatchlistSuccess(response.data.watchlist));
    toast.success(response.data.message);
  } catch (error) {
    dispatch(userSlice.actions.toggleWatchlistFailed());
    toast.error(error.response?.data?.message || "Failed to update watchlist");
  }
};

export default userSlice.reducer;
