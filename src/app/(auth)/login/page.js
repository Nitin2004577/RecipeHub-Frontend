"use client";
import React, { useEffect } from "react";
import { REGISTER_ROUTE } from "@/constants/routes";
import { HOME_ROUTE } from "@/constants/routes";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { EMAIL_REGEX } from "@/constants/regex";
import LogoBlack from "@/assets/images/recipehub-black-text.png";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import PasswordInput from "../_components/PasswordInput";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "@/redux/auth/authActions";
import Button from "@/components/Button";

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const router = useRouter();

  const dispatch = useDispatch();
  const { user, error, loading } = useSelector((state) => state.auth);

  const submitForm = async (data) => {
    dispatch(loginUser(data));
  };

  useEffect(() => {
    if (error) {
      toast.error(error, {
        autoClose: 1200,
      });
    }

    if (user) {
      router.push(HOME_ROUTE);
    }
  }, [user, router, error]);

  return (
    <div className="max-w-xl  bg-white  rounded-r-2xl px-10 py-5 flex flex-col justify-center">
      {/* Logo / Title */}
      <div className="mx-auto ">
        {" "}
        <Image
          src={LogoBlack}
          width={200}
          alt="RecipeHub Logo"
          className="object-center select-none"
        />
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
          <PasswordInput
            {...register("password", {
              required: "Password is required.",
              minLength: {
                value: 6,
                message: "Password length must be greater than 6.",
              },
            })}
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
        <Button loading={loading} label="Login" />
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
