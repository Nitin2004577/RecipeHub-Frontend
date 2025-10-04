"use client";
import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye } from "@fortawesome/free-regular-svg-icons";
import { faEyeSlash } from "@fortawesome/free-regular-svg-icons";

const PasswordInput = (props) => {
  const [showPassword, setShowPassword] = useState(false);
  return (
    <div className="relative">
      <input
        type={showPassword ? "text" : "password"}
        id="password"
        placeholder="********"
        {...props}
        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-400"
      />

      <FontAwesomeIcon
        onClick={() => setShowPassword(prev => !prev)}
        icon={showPassword ? faEye : faEyeSlash}
        className="absolute right-4 top-3 font-semibold cursor-pointer select-none"
      />
    </div>
  );
};

export default PasswordInput;
