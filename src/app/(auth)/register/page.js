"use client";
import { HOME_ROUTE, LOGIN_ROUTE } from "@/constants/routes";
import Link from "next/link";
import { useForm } from "react-hook-form";
import React, { useEffect } from "react";
import Image from "next/image";
import LogoBlack from "@/assets/images/recipehub-black-text.png";
import { EMAIL_REGEX } from "@/constants/regex";
import PasswordInput from "../_components/PasswordInput";
import { useRouter } from "next/navigation";
import { signUp } from "@/api/auth.js";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { registerUser } from "@/redux/auth/authActions";
import Button from "@/components/Button";

const Register = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const password = watch("password");
  const router = useRouter();
  const { user, error, loading } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const submitForm = (data) => {
    dispatch(
      registerUser({
        fullName: data.fullName,
        email: data.email,
        password: data.password,
        confirmPassword: data.confirmPassword,
      })
    );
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
          <PasswordInput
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
          <PasswordInput
            id="Confirm Password"
            {...register("confirmPassword", {
              required: "Confirm Password is required.",
              minLength: {
                value: 6,
                message: "Password length must be greater than 6.",
              },
              validate: (value) =>
                value === password || "Password do not match!",
            })}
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
            className="ml-2 block text-sm text-gray-700 outline-none"
          >
            I accept the
            <span>
              <Link
                href="#"
                className="text-blue-400 font-semibold hover:underline ml-2"
              >
                Terms and Conditions
              </Link>
            </span>
          </label>
        </div>
        <Button loading={loading} label="Sign Up" />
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
