"use client";
import { FireIcon } from "@/assets/svg/FireIcon";
import * as React from "react";
import bg from "@/assets/images/CoverBg.png";
import Image from "next/image";
import phoneImg from "@/assets/images/whyChooseUsMobile.png";
import backgroundImg from "@/assets/images/whyChooseUsBg.png";
import { ResponsiveWrapper } from "../atoms/ResponsiveWrapper";

export function WhyChooseUs() {
  const [active, setActive] = React.useState(0);
  const items = [
    {
      text: "Ride-Hailing Services",
      desc: "Discover our extensive selection of ride-hailing services, designed to meet all your transportation needs.",
    },
    {
      text: "Market Place",
      desc: "Our marketplace brings together a diverse range of products and services, all in one place. A wide range of categories, from fashion to electronics.",
    },
    {
      text: "Olakz Food",
      desc: "Satisfy your cravings with our food delivery service! Browse menus from your favourite restaurants, discover new eateries, and order with ease.",
    },
    {
      text: "Delivery Services",
      desc: "Get what you need, when you need it! Our delivery service brings packages right to your door with fast delivery times, real-time tracking, secure handling.",
    },
    {
      text: "Airtime & Data ",
      desc: "Satisfy your cravings with our food delivery service! Browse menus from your favorite restaurants, discover new eateries, and order with ease!",
    },
  ];

  return (
    <div className="py-5 font-Sansation relative bg-transparent">
      <Image
        alt="img"
        className="object-cover w-full h-full absolute top-0 left-0"
        src={backgroundImg}
      />

      <ResponsiveWrapper>
        <div className="flex items-center justify-center w-full z-10">
          <p className="bg-[#8181812E] inline-flex px-3 py-1 rounded-full items-center gap-2 border text-sm md:text-base text-center w-fit z-10">
            <FireIcon />
            Why Choose Us
          </p>
        </div>
        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-8 items-center mt-10">
          <div className="flex justify-center lg:justify-start w-full">
            <Image
              alt="img"
              className="w-[220px] sm:w-[300px] md:w-[400px] m-auto lg:m-0"
              src={phoneImg}
            />
          </div>
          {/* Right: Text and features */}
          <div>
            <h1 className="text-2xl sm:text-4xl font-Nunito font-bold mt-6 grid gap-4 md:gap-6 leading-tight md:leading-20 text-center">
              All Your Daily Needs In One App
            </h1>
            <div className="grid gap-4 max-h-[30rem] overflow-y-scroll scrollbar-left pl-0 md:pl-4 mt-4 custom-scrollbar">
              {items.map((item, i) => {
                const isActive = i === active;
                return (
                  <div
                    onClick={() => setActive(i)}
                    className={`${
                      isActive ? "bg-[#DFEDFF]" : "border-[#DFEDFF]"
                    } border p-4 md:p-6 pr-8 md:pr-20 rounded-xl cursor-pointer transition-all hover:shadow-lg duration-300`}
                    key={i}
                  >
                    <h1 className="font-semibold text-base md:text-lg">{item.text}</h1>
                    <p
                      className={`text-gray-500 mt-2 ${
                        isActive && "text-gray-700"
                      } text-sm md:text-base`}
                    >
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </ResponsiveWrapper>
    </div>
  );
}
