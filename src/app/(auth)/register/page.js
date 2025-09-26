"use client";
import { LOGIN_ROUTE } from "@/constants/routes";
import Link from "next/link";
import { useForm } from "react-hook-form";
import React from "react";
import Image from "next/image";
import LogoBlack from "@/assets/images/recipehub-black-text.png";
import { EMAIL_REGEX } from "@/constants/regex";

const Register = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const submitForm = (data) => {
    console.log(data);
  };
  return (
    <div className="max-w-xl  bg-white  rounded-r-2xl px-10 py-5 flex flex-col justify-center">
      {/* Logo */}
      <div className="mx-auto ">
        {" "}
        <Image src={LogoBlack} width={200} className="object-center" />
      </div>
      <h2 className="text-xl font-bold mb-6">
        Create <br /> your Account
      </h2>
      {/* <!-- Signup Form --> */}
      <form onSubmit={handleSubmit(submitForm)} className="space-y-5">
        <div>
          <label className="block mb-1 font-semibold">Full Name</label>
          <input
            type="text"
            placeholder="fullname"
            {...register("fullName", {
              required: "Full Name is required.",
            })}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-400"
          />
          <div className="h-1">
            <p className="text-red-600 text-sm">{errors.fullName?.message}</p>
          </div>
        </div>

        <div>
          <label className="block mb-1 font-semibold">Email</label>
          <input
            type="email"
            placeholder="name@gmail.com"
            {...register("email", {
              required: "Email is required.",
              pattern: {
                value: EMAIL_REGEX,
                message: "Invalid email address.",
              },
            })}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-400"
          />
          <div className="h-1">
            <p className="text-red-600 text-sm">{errors.email?.message}</p>
          </div>
        </div>

        <div>
          <label className="block mb-1 font-semibold">Password</label>
          <input
            type="password"
            placeholder="********"
            {...register("password", {
              required: "Password is required.",
              minLength: {
                value: 6,
                message: "Password length must be greater than 6.",
              },
            })}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-400"
          />
          <div className="h-1">
            <p className="text-red-600 text-sm m-1">
              {errors.password?.message}
            </p>
          </div>
        </div>

        <div>
          <label className="block mb-1 font-semibold">Confirm Password</label>
          <input
            type="password"
            placeholder="********"
            {...register("confirmPassword", {
              required: "Confirm Password is required.",
              minLength: {
                value: 6,
                message: "Password length must be greater than 6.",
              },
            })}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-400"
          />
          <div className="h-1">
            <p className="text-red-600 text-sm m-1">
              {errors.confirmPassword?.message}
            </p>
          </div>
        </div>
        <div className="flex items-center">
          <input
            type="checkbox"
            id="remember"
            className="h-4 w-4 text-orange-600 focus:ring-orange-400 border-gray-300 rounded"
          />
          <label
            htmlFor="remember"
            className="ml-2 block text-sm text-gray-700"
          >
            I accept the
            <span>
              <Link
                href="#"
                className="text-blue-400 font-semibold hover:underline"
              >
                Terms and Conditions
              </Link>
            </span>
          </label>
        </div>
        <button
          type="submit"
          className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 rounded-md"
        >
          Sign Up
        </button>
      </form>

      <p className="mt-4 text-sm">
        Already have an account?
        <Link
          href={LOGIN_ROUTE}
          className="text-orange-600 font-semibold hover:underline ml-2"
        >
          Login
        </Link>
      </p>
    </div>
  );
};

export default Register;
