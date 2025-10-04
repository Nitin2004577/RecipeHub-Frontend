import React from "react";
import { AiOutlineLoading } from "react-icons/ai";


const Loader = () => {
  
  return (
    <div className="flex gap-4 items-center mt-8 w-screen flex-col">
      <AiOutlineLoading  className="max-w-5xl animate-spin text-5xl font-bold" />
    </div>
  );
};

export default Loader;
