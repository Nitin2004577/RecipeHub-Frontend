"use client";
import React, { useEffect, useState } from "react";
import { LOGIN_ROUTE } from "@/constants/routes";
import { useRouter } from "next/navigation";
import Loader from "@/components/Loader";
import { useSelector } from "react-redux";
import welcomeImageFood from "@/assets/images/hero-section-food-image.png"
import Image from "next/image";
import ExploreSection from "./_components/ExploreSection";
import Categories from "./_components/Categories";
import Footer from "@/components/Footer";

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

  return (
    <>

      <div className="bg-white  min-h-screen flex lg:mt-4 flex-col">

        {/* <!-- Main Section --> */}
        <section className="flex justify-between items-center py-20 border-b-2 border-gray-400">
          <div className="w-1/2 text-center">
            <h1 className="text-4xl md:text-6xl font-extrabold mb-4 text-red-600">Welcome To RecipeHub</h1>
            <p className="text-lg md:text-xl mb-6">From quick weeknight dinners to gourmet feasts, find your next favorite dish here. Discover a world of culinary delights at your fingertips!</p>
            <a href="#subscribe" className="inline-block bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-full">EXPLORE RECIPES</a>
          </div>
          <div className="lg:mr-20">
            <Image src={welcomeImageFood} alt="Welcome Image" className="w-120 h-120 object-cover" />
          </div>
        </section>

        <ExploreSection />

        <Categories />

        {/* <!-- Description Section --> */}
        <section id="Description" className="relative py-20 flex items-center justify-center min-h-[350px] bg-center bg-cover" style={{ backgroundImage: "url('/assets/images/spices.jpg')" }}>
          <div className="relative z-10 max-w-3xl w-full mx-auto">
            <p className="text-center text-xl md:text-2xl text-white font-semibold  bg-opacity-0  ">
              2025 marks a new era for food lovers everywhere. At RecipeHub, we believe every meal is a chance to create memories, share joy, and explore new flavors. Thank you for being part of our growing community—here’s to many more delicious adventures together!
            </p>
          </div>
          <div className="absolute inset-0 bg-black opacity-30 z-0"></div>
        </section>

        <Footer />
      </div>

    </>);
};

export default HomePage;
