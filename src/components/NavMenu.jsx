import React from "react";
import navlinks from "@/constants/navlinks";
import Link from "next/link";

const NavMenu = () => {
    
  return (
    <nav className="flex items-center justify-around w-2/3">
      {navlinks.map((navlink, index) => {
        return (
          <Link
            key={index}
            href={navlink.route}
            className="font-bold text-black text-xl md:text-lg sm:text-base hover:text-orange-500"
          >
            {navlink.label}
          </Link>
        );
      })}
    </nav>
  );
};

export default NavMenu;
