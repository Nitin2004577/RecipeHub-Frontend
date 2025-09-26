"use client";
import React from "react";
import { redirect } from "next/navigation";
import { LOGIN_ROUTE } from "@/constants/routes";

const HomePage = () => {
  const authToken = localStorage.getItem("authToken");

  if (!authToken) {
    redirect(LOGIN_ROUTE);
  }

  return <div>HomePage</div>;
};

export default HomePage;
