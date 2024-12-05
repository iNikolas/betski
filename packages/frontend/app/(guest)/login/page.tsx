import Image from "next/image";
import React from "react";

import patternImage from "@/assets/backgrounds/pattern.svg?url";
import LogoSvg from "@/assets/logo.svg";
import CheckmarkGreenBgIcon from "@/assets/icons/checkmark-green-bg.svg";

import blurImage from "./assets/blur.svg?url";
import { LoginButton } from "./components/login-button";

export default function Page() {
  return (
    <div className="relative flex flex-col items-center pt-11 pb-[46px] px-3.5 w-full overflow-hidden rounded-[11px] max-w-[666px]">
      <div className="absolute inset-0 bg-secondary-semitransparent-gradient -z-20" />
      <div className="absolute inset-[1.5px] bg-base-200 -z-20 rounded-[11px]" />
      <Image
        src={blurImage}
        alt="backgroundblur"
        className="absolute top-0 left-0 w-full h-full -z-10 object-fill"
      />
      <Image
        src={patternImage}
        alt="background pattern"
        className="absolute top-0 left-0 w-full h-auto -z-10"
      />
      <div className="flex gap-2 items-end mb-[27px]">
        <LogoSvg />
        <CheckmarkGreenBgIcon className="mb-[1px]" />
      </div>
      <h2 className="mb-1">Welcome to Betski Dashboard</h2>
      <p className="mb-8 sm:text-[1rem]">
        To reach dashboard connect your wallet first!
      </p>
      <div className="flex flex-col xs:flex-row gap-[15px] w-full max-w-[331px] xs:[&>*]:basis-[calc(50%-7.5px)]">
        <LoginButton />
        <button className="btn btn-secondary sm:-order-1" type="button">
          Go home
        </button>
      </div>
    </div>
  );
}
