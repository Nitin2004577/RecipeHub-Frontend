import { LOGIN_ROUTE } from "@/constants/routes";
import React from "react";
import { useRouter } from "next/navigation";

const ProfileModal = () => {
  const router = useRouter();

  const logout = () => {
    localStorage.removeItem("authToken");
    router.push(LOGIN_ROUTE);
  };

  return (
    <div className="absolute right-0 mt-2 w-52 bg-white shadow-xl rounded-xl border border-gray-200 overflow-hidden">
      <ul className="">
        <li>
          <button className="block px-5 py-5 border-b-1 border-gray-300 text-md w-full text-left cursor-pointer text-gray-700 font-medium hover:bg-orange-50 hover:text-orange-600 transition-colors duration-200">
            View Profile
          </button>
        </li>
        <li>
          <button
            onClick={logout}
            className="block px-5 py-5 text-md w-full text-left text-gray-700 font-medium cursor-pointer  hover:bg-orange-100 hover:text-orange-700 transition-colors duration-200"
          >
            Logout
          </button>
        </li>
      </ul>
    </div>
  );
};

export default ProfileModal;
