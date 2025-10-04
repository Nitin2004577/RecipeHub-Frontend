"use client";
import React, { useEffect, useState } from "react";
import { LOGIN_ROUTE } from "@/constants/routes";
import { useRouter } from "next/navigation";
import Loader from "@/components/Loader";
import { useSelector } from "react-redux";

const HomePage = () => {
  
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {

    if (!user) {
      router.push(LOGIN_ROUTE);
    } else {
      setLoading(false);
    }

  }, [router, user]);

  if (loading) return <Loader />;

  return <div>HomePage</div>;
};

export default HomePage;
