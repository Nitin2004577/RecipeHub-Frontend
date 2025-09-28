import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch } from "@fortawesome/free-solid-svg-icons";

const SearchBar = () => {
  return (
    <>
      <div className="flex-1 flex justify-center px-2">
        <div className="relative w-full max-w-xs">
          <input
            type="text"
            placeholder="Search"
            className="w-full pl-10 pr-3 py-1.5 rounded-full bg-purple-100 text-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-300 text-sm"
          />
          <FontAwesomeIcon
            icon={faSearch}
            className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500"
          />
        </div>
      </div>
    </>
  );
};

export default SearchBar;
