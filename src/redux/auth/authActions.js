import { createAsyncThunk } from "@reduxjs/toolkit";
import { login, signUp } from "@/api/auth";
import { updateUser } from "@/api/profile";
import { setAutoLogout } from "@/utils/autoLogout";

// Login
export const loginUser = createAsyncThunk(
  "auth/login",
  async (data, { rejectWithValue }) => {
    try {
      const response = await login(data);
      const token = response.data?.authToken;
      if (token) {
        localStorage.setItem("authToken", token);
        setAutoLogout(token);
      }
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Register
export const registerUser = createAsyncThunk(
  "auth/register",
  async (data, { rejectWithValue }) => {
    try {
      const response = await signUp(data);
      if (response.data?.authToken) {
        localStorage.setItem("authToken", response.data.authToken);
      }
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Update user
export const updateUserData = createAsyncThunk(
  "auth/updateUser",
  async (data, { rejectWithValue }) => {
    try {
      const response = await updateUser(data);
      return response.data; // 
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);
