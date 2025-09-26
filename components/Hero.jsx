"use client";
import Image from "next/image";
import logo1 from "../public/logo1.png";

export default function LogoHeader() {
  return (
    <header className="w-full p-4 flex items-center bg-[#10679B]">
      <div className="flex items-center">
        <Image
          src={logo1}
          alt="Logo"
          width={150}
          height={50} 
        />
      </div>
    </header>
  );
}
