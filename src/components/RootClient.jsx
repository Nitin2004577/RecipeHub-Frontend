'use client'

import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { jwtDecode } from "jwt-decode";
import { logout } from "@/redux/auth/authSlice";

function setupAutoLogout(dispatch, token) {
  const { exp } = jwtDecode(token);
  const timeLeft = exp * 1000 - Date.now();

  if (timeLeft > 0) {
    setTimeout(() => {
      dispatch(logout());
    }, timeLeft);
  } else {
    dispatch(logout());
  }
}

export default function RootClient({ children }) {
  const dispatch = useDispatch();

  useEffect(() => {
    const token = localStorage.getItem("authToken");

    if (token) {
      try {
        const { exp } = jwtDecode(token);
        if (Date.now() >= exp * 1000) {
          dispatch(logout());
        } else {
          setupAutoLogout(dispatch, token);
        }
      } catch {
        dispatch(logout());
      }
    }
  }, [dispatch]);

  return <>{children}</>;
}
