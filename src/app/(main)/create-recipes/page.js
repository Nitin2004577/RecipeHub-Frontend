"use client";
import Image from "next/image";
import React from "react";
import CreateForm from "./_components/CreateForm";

const Page = () => {
  return (
    <div className="bg-white min-h-screen flex flex-col">

      {/* Top Background */}
      <section className="bg-[url('/create-recipes-bg.jpg')] bg-cover bg-no-repeat bg-center w-full h-40 md:h-48"></section>

      {/* Add Recipe Section */}
      <section className="relative z-10">
        <div className="max-w-2xl mx-auto bg-white border border-black shadow-xl p-6 sm:p-8 -mt-24 rounded-md">
          
          <header className="mb-6 border-b pb-4 border-gray-400">
            <div className="flex items-center gap-4 text-2xl font-bold">
              <span>+</span>
              <h1>Add A Recipe</h1>
            </div>
            <p className="text-sm text-gray-600 mt-1">
             Create Your Recipe — Share Your Best Dish With the World
            </p>
          </header>

        <CreateForm />
        </div>
      </section>
    </div>
  );
};

export default Page;
