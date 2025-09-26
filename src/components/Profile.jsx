import React from "react";
import Image from "next/image";

const Profile = () => {
    
  return (
    <>
      <Image
        src="/default-user.png"
        alt="User"
        width={45}
        height={40}
        className="rounded-full border-2 border-black cursor-pointer"
      />
    </>
  );
};

export default Profile;
