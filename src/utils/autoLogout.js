// utils/auth.js
import { jwtDecode } from "jwt-decode";
import { logout } from "@/redux/auth/authSlice";
import { store } from "@/redux/store";

let logoutTimer;

export const setAutoLogout = (token) => {
  if (!token) return;

  const decoded = jwtDecode(token);
  const exp = decoded.exp * 1000; // in seconds
  const now = Date.now() / 1000; // seconds

  const timeLeft = exp - now;

  if (timeLeft <= 0) {
    store.dispatch(logout());
    return;
  }

  // Clear previous timer if any
  if (logoutTimer) clearTimeout(logoutTimer);

  logoutTimer = setTimeout(() => {
    store.dispatch(logout());
    alert("Session expired. Logged out automatically.");
  }, timeLeft * 1000);
};
