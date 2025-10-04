"use client";
import React from "react";
import { useState } from "react";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPenToSquare, faBars } from "@fortawesome/free-solid-svg-icons";

import Logo from "./Logo";
import NavMenu from "./NavMenu";
import SearchBar from "./SearchBar";
import Profile from "./ProfilePic";
import ProfileModal from "./ProfileModal";

const Header = () => {
  
  const [open, setOpen] = useState(false);

  return (
    <header className="shadow-lg">
      <div className="bg-white container mx-auto   flex items-center justify-between px-4 py-3 sm:px-8">
        {/* <!-- Mobile Menu Icon (visible on small only) --> */}
        <div className="sm:hidden">
          <FontAwesomeIcon
            icon={faBars}
            className="text-3xl font-bold text-gray-700"
          />
        </div>

        <Logo />
        <SearchBar />

        {/* <!-- Profile Icon --> */}
        <div className="flex items-center sm:hidden">
          <Profile />
        </div>

        {/* <!-- Nav Links + Profile (shown on sm and up) --> */}
        <div className="hidden sm:flex items-center justify-around w-1/2">
          <NavMenu />

          <div className="flex items-center gap-4">
            <FontAwesomeIcon
              icon={faPenToSquare}
              className="text-2xl hover:text-orange-500"
            />

            <div className="relative">
              <button
                onClick={() => setOpen(!open)}
                className="focus:outline-none relative"
              >
                <Profile />
              </button>
              {open && <ProfileModal />}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
