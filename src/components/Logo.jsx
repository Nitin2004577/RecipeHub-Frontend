import React from "react";
import Link from "next/link";
import Image from "next/image";

import LogoBlack from "@/assets/images/recipehub-black-text.png";
import { HOME_ROUTE } from "@/constants/routes";

const Logo = () => {
  return (
    <div className="hidden sm:block">
      <Link href={HOME_ROUTE}>
        <Image className="w-30" src={LogoBlack} alt="logo" />
      </Link>
    </div>
  );
};

export default Logo;
