"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { updateUser } from "@/api/profile";
import { useRouter } from "next/navigation";

const ProfileProfile = () => {
  const [change, setChange] = useState(false);
  const [preview, setPreview] = useState(null);
  const router = useRouter();

  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      fullName: user?.fullName || "",
      bio: "",
    },
  });

  useEffect(() => {
    if (!user) {
      router.push(LOGIN_ROUTE);
    }
  }, [user, router]);

  if (!user) return null;
  //clear fields handler
  const handleClear = () => {
    setChange(false);
  };

  const onSubmit = async (data) => {
    console.log("Form submitted:", data);
    try {
      const res = await dispatch(update(user._id, data)).unwrap();
      return res.data;
    } catch (error) {
      console.log(error.message);
    }
  };

  return (
    <div className="min-h-screen flex flex-col mt-1 ">
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row min-h-[70vh]">
          {/* Profile Section */}
          <section className="md:w-1/2 pr-0 md:pr-8">
            <header className="flex justify-center items-center mb-4 relative">
              <h1 className="text-3xl font-bold text-center w-full">Profile</h1>
              <button
                className="absolute right-0 bg-orange-500 hover:bg-orange-600 text-white px-4 py-1 rounded text-md cursor-pointer"
                onClick={() => setChange(true)}
              >
                Edit
              </button>
            </header>

            {/* FORM */}
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="flex flex-col items-center mb-6"
            >
              {/* Profile Image */}
              <div className="relative group cursor-pointer mb-4 border-4  border-gray-500 rounded-full">
                <Image
                  src={preview || user.profileImage.url}
                  width={150}
                  height={150}
                  className="w-32 h-32 rounded-full object-cover"
                  alt="Profile"
                />

                {/* Hidden File Input */}
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  id="profileImage"
                  {...register("profileImage")}
                  onChange={(e) => {
                    const file = e.target.files[0];
                    if (file) {
                      const previewUrl = URL.createObjectURL(file);
                      setPreview(previewUrl);
                    }
                  }}
                />

                {/* Hover Overlay */}
                {change && (
                  <div
                    className="absolute inset-0 bg-black bg-opacity-50 text-white flex items-center justify-center 
                    rounded-full opacity-0 group-hover:opacity-60 transition-all"
                    onClick={() =>
                      document.getElementById("profileImageInput").click()
                    }
                  >
                    Change Photo
                  </div>
                )}
              </div>

              {/* Full Name */}
              <input
                disabled={!change}
                {...register("fullName", {
                  required: "Full name is required",
                  minLength: {
                    value: 3,
                    message: "Name must be at least 3 characters",
                  },
                })}
                autoComplete="off"
                type="text"
                placeholder="Full Name"
                className="border border-gray-300 rounded px-3 py-1 mb-2 w-3/4"
              />
              {errors.fullName && (
                <p className="text-red-500 text-sm">
                  {errors.fullName.message}
                </p>
              )}

              {/* Bio */}
              <textarea
                disabled={!change}
                {...register("bio", {
                  maxLength: {
                    value: 200,
                    message: "Bio cannot exceed 200 characters",
                  },
                })}
                autoComplete="off"
                placeholder="Bio"
                className="border border-gray-300 rounded px-3 py-1 mb-2 w-3/4 h-24"
              />
              {errors.bio && (
                <p className="text-red-500 text-sm">{errors.bio.message}</p>
              )}

              <div className="flex gap-4 mt-4">
                <button
                  className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded text-md cursor-pointer transition-all"
                  onClick={() => handleClear()}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded text-md cursor-pointer transition-all"
                >
                  Change
                </button>
              </div>
            </form>

            {/* Comments Section */}
            <section aria-labelledby="comments">
              <h2
                id="comments"
                className="text-2xl font-semibold text-center mb-2"
              >
                Your Comments
              </h2>

              <div className="grid grid-cols-4 gap-4 mb-4 px-2"></div>

              <div className="flex justify-center">
                <button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-1 rounded text-md cursor-pointer">
                  See more
                </button>
              </div>
            </section>
          </section>

          {/* Divider */}
          <div className="w-px bg-gray-300 mx-4 hidden md:block"></div>

          {/* My Recipes Section */}
          <section
            className="md:w-1/2 pl-0 md:pl-8 mt-8 md:mt-0 flex flex-col items-center"
            aria-labelledby="my-recipes"
          >
            <h2 id="my-recipes" className="text-2xl font-bold mb-4 text-center">
              My Recipes
            </h2>

            <div className="grid grid-cols-3 gap-4 mb-4 px-2 w-full"></div>

            <div className="flex justify-center">
              <button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-1 rounded text-sm">
                See more
              </button>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default ProfileProfile;
