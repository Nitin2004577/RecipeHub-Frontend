import React, { useEffect, useRef, useState } from "react";
import { IoSearch } from "react-icons/io5";

const SearchBar = () => {

  return (
    <div className="flex gap-4 items-center">


      <div>
        <input type="search" name="search" className="border border-gray-400 px-4 py-1 w-96 rounded-lg" placeholder="Search Recipes" autoComplete="off" />
      </div>

      <div onClick={() => setOpenSearch(prev => !prev)} className="select-none">
        <IoSearch className="text-2xl select-none" />
      </div>


    </div>

  );
};

export default SearchBar;
