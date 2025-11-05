import React from "react";
import Image from "next/image";
import { useSelector } from "react-redux";
import defaultProfilePic from "@/assets/images/default-user-pic.png"
const Profile = () => {
  const { user } = useSelector((state) => state.auth)
  return (
    <>
      <Image
        src={user?.profileImage?.url ||defaultProfilePic }
        alt="User"
        width={40}
        height={40}
        className="rounded-full w-10 h-10 border-2 p-[1.5] border-black cursor-pointer object-center object-cover"
      />
    </>
  );
};

export default Profile;
