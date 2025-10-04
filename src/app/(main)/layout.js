"use client";
import React, { useEffect, useState } from "react";
import Header from "../../components/Header";

const MainLayout = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  useEffect(() => {
    const authToken = localStorage.getItem("authToken");
    if (authToken) setIsAuthenticated(true);
  }, []);
  return (
    <>
      {isAuthenticated && <Header />}
      {children}
    </>
  );
};

export default MainLayout;
