import React from "react";
import AuthLoader from "@/app/(auth)/_components/AuthLoader";

const Button = ({
  label,
  loading = false,
  type = "submit",
  className = " bg-orange-500 hover:bg-orange-600 active:bg-orange-700 text-white ",
}) => {
  
  return (
    <button
      type={type}
      disabled={loading}
      className={`w-full flex justify-center gap-2 transition-all  font-bold py-2 rounded-md ${className}`}
    >
      {loading ? <AuthLoader /> : label}
    </button>
  );
};

export default Button;
