import { FireIcon } from "@/assets/svg/FireIcon";
import * as React from "react";
import mapBg from "@/assets/images/map.png";
import Image from "next/image";
import { UserIcon } from "@/assets/svg/UserIcon";
import { FleetIcon } from "@/assets/svg/FleetIcon";
import { BagIcon } from "@/assets/svg/BagIcon";
import { CarIcon } from "@/assets/svg/CarIcon";
import { ResponsiveWrapper } from "../atoms/ResponsiveWrapper";

export function Services() {
  const items = [
    {
      icon: <UserIcon />,
      color: "#E4F0FF",
      textColor: "#0879FF",
      text: "Users",
      desc: 'Experience seamless living with our all-in-one app, where you can easily book rides, track logistics, order food from restaurants, shop on our marketplace, buy airtime, and more - all at your fingertips!"',
    },
    {
      icon: <CarIcon />,
      color: "#F2EEFF",
      textColor: "#6E39FF",
      text: "Riders",
      desc: "Discover endless earning opportunities with our comprehensive app! As a driver, accept ride requests, handle logistics, deliver tasty meals from local eateries, shop in our marketplace, ",
    },
    {
      icon: <BagIcon />,
      color: "#FFEDE5",
      textColor: "#FF5001",
      text: "Vendors",
      desc: "Expand your reach and increase sales by partnering with our platform, allowing you to showcase your products to a wider audience and streamline your delivery logistics.",
    },
    {
      icon: <FleetIcon />,
      color: "#F1FFE8",
      textColor: "#3E9B00",
      text: "Fleet Owners",
      desc: "Manage your vehicles efficiently with our fleet management tools, providing real-time tracking, maintenance alerts, and performance analytics to optimize your operations.",
    },
  ];

  return (
    <div className="pt-20 font-Sansation relative">
      <Image
        alt="img"
        className="object-cover opacity-40 w-full h-full absolute top-0 left-0"
        src={mapBg}
      />
      <ResponsiveWrapper>
        <div className="text-center">
          <p className="bg-[#8181812E] inline-flex px-3 py-1 rounded-full items-center gap-2 border text-sm md:text-base text-center w-fit z-10">
            <FireIcon />
            Services
          </p>

          <h1 className="text-3xl md:text-6xl font-Nunito font-bold mt-6 grid gap-4 md:gap-6 leading-tight md:leading-20">
            ALL IN ONE APP
          </h1>
          <p className="text-base md:text-xl mt-6 md:mt-8 max-w-md lg:max-w-none mx-auto lg:mx-0">
            Revolutionize your mobility ecosystem with our comprehensive
            platform. For Users, fleet owners, riders, and vendors, all in one.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 my-12 md:my-20">
          {items.map((item, i) => {
            return (
              <div
                key={i}
                style={{ backgroundColor: item.color }}
                className="p-6 md:p-8 py-8 md:py-12 relative rounded-2xl shadow-lg"
              >
                <div className="flex gap-2 items-center">
                  {item.icon}
                  <p
                    style={{ color: item.textColor }}
                    className="text-base md:text-lg"
                  >
                    {item.text}
                  </p>
                </div>
                <p className="mt-4 leading-relaxed tracking-wide text-sm md:text-base">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </ResponsiveWrapper>
    </div>
  );
}
