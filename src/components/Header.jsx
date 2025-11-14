"use client";
import React, { useEffect, useRef } from "react";
import { useState } from "react";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPenToSquare, faBars } from "@fortawesome/free-solid-svg-icons";

import Logo from "./Logo";
import NavMenu from "./NavMenu";

import SearchBar from "./SearchBar";
import Profile from "./ProfilePic";
import ProfileModal from "./ProfileModal";
import { CREATE_RECIPES } from "@/constants/routes";
import Link from "next/link";

const Header = () => {

  const [open, setOpen] = useState(null);

  //use ref to close modal 
  const modalRef = useRef(false)

  useEffect(() => {
    if (open) {
      document.addEventListener("click", handleModalClose);
    }
    return () => {
      document.removeEventListener("click", handleModalClose);
    }
  }, [open])

  // function to hadnle the closing of the modal
  const handleModalClose = (e) => {
    if (modalRef.current && !modalRef.current.contains(e.target)) {
      setOpen(false);
    }
  }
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

        {/* <!-- Profile Icon --> */}
        <div className="flex items-center sm:hidden">
          <Profile />
        </div>

        {/* <!-- Nav Links + Profile (shown on sm and up) --> */}
        <div className="hidden sm:flex items-center justify-around w-1/2">
          <NavMenu />

          <div className="flex items-center gap-4">
            <Link href={CREATE_RECIPES}>
            <FontAwesomeIcon
              icon={faPenToSquare}
              className="text-2xl hover:text-orange-500 cursor-pointer"
            /></Link>
            

            <div className="relative">
              <button
                onClick={() => setOpen(!open)}
                className="focus:outline-none relative"
              >
                <Profile />
              </button>
              <div ref={modalRef}>
                {open && <ProfileModal />}
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
