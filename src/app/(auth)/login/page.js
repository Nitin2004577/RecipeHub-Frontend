"use client";
import React from "react";
import { REGISTER_ROUTE } from "@/constants/routes";
import { HOME_ROUTE } from "@/constants/routes";
import Link from "next/link";
import { login } from "@/api/auth";
import { useForm } from "react-hook-form";
import { EMAIL_REGEX } from "@/constants/regex";
import LogoBlack from "@/assets/images/recipehub-black-text.png";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const router = useRouter();

  const submitForm = async (data) => {
    try {
      const res = await login({
        email: data.email,
        password: data.password,
      });
      console.log(res);
      localStorage.setItem("authToken", res.data?.authToken);
      router.push(HOME_ROUTE);
    } catch (error) {
      console.log(error);

      toast.error(error.response?.data, {
        autoClose: 1200,
      });
    }
  };

  return (
    <div className="max-w-xl  bg-white  rounded-r-2xl px-10 py-5 flex flex-col justify-center">
      {/* Logo / Title */}
      <div className="mx-auto ">
        {" "}
        <Image src={LogoBlack} width={200} className="object-center" />
      </div>

      <h2 className="text-xl font-bold mb-6 text-center">
        Login to <br />
        your Account
      </h2>
      {/* Form */}
      <form onSubmit={handleSubmit(submitForm)} className="space-y-5">
        {/* Email */}
        <div>
          <label className="block mb-1 font-semibold">Email</label>
          <input
            type="email"
            id="email"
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

        {/* Password */}
        <div>
          <label className="block mb-1 font-semibold">Password</label>
          <input
            type="password"
            id="password"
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
        <div className="flex justify-between items-center">
          {/* Remember Me */}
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
              Remember me
            </label>
          </div>
          {/* Forgot password */}
          <div className="">
            <Link href="#" className="text-sm text-orange-600 hover:underline">
              Forgot Password?
            </Link>
          </div>
        </div>

        {/* Login Button */}
        <button
          type="submit"
          className="w-full bg-orange-500 hover:bg-orange-600 active:bg-orange-700 transition-all  text-white font-bold py-2 rounded-md"
        >
          Login
        </button>
      </form>

      {/* Register */}
      <p className="mt-4 text-sm text-center">
        Do not have an account?
        <Link
          href={REGISTER_ROUTE}
          className="text-orange-600 font-semibold hover:underline ml-2"
        >
          Sign up
        </Link>
      </p>
    </div>
  );
};
export default Login;
