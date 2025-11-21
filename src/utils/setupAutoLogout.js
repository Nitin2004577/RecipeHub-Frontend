import jwtDecode from "jwt-decode";
import { logout } from "@/redux/authSlice";
import { store } from "@/redux/store";

export const setupAutoLogout = (token) => {
  try {
    const { exp } = jwtDecode(token);
    const expiryTime = exp * 1000 - Date.now(); // ms

    if (expiryTime <= 0) {
      store.dispatch(logout());
    } else {
      setTimeout(() => {
        store.dispatch(logout());
      }, expiryTime);
    }
  } catch (err) {
    console.error("Invalid token:", err);
    store.dispatch(logout());
  }
};
