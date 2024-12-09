import React from "react";

import LogoSvg from "@/assets/logo.svg";
import { Card } from "@/components/ui/card";
import CheckmarkGreenBgIcon from "@/assets/icons/checkmark-green-bg.svg";

import { LoginButton } from "./components/login-button";

export default function Page() {
  return (
    <Card className="max-w-[666px]">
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
    </Card>
  );
}
