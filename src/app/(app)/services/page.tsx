"use client";
import { ResponsiveWrapper } from "@/components/atoms/ResponsiveWrapper";
import { MainContainer } from "@/components/template/MainContainer";
import Image from "next/image";
import mapBg from "@/assets/images/worldMapBg.png";
import servicesHero from "@/assets/images/servicesImg.png";
// import servicesHero from "@/assets/images/servicesHero.png";
import { Testimonials } from "@/components/molecules/Testimonials";
import { Download } from "lucide-react";
import { DownloadApp } from "@/components/molecules/DownloadApp";
import { Button } from "@/components/ui/button";
import { EverydayEssentials } from "@/components/molecules/EverydayEssentials";
import { EmpoweringMobility } from "@/components/molecules/EmpoweringMobility";
import { FleetOperations } from "@/components/molecules/FleetOperations";
import { animateScroll as scroll, scrollSpy } from "react-scroll";

export default function Home() {
  const valueItems = [
    {
      title: "Innovation",
      text: `We're driven by the power of technology to improve lives. Our mission is to make transportation and logistics more accessible, affordable, and sustainable.`,
    },
    {
      title: "Customer-centric",
      text: `At the heart of everything we do is a commitment to exceptional experiences for riders, drivers, customers, and partners building lasting relationships that matter.`,
    },
    {
      title: "Integrity",
      text: `Guided by transparency, honesty, and fairness in every interaction, rooted in integrity that drives everything we do, fostering trust and accountability.`,
    },
    {
      title: "Community",
      text: `We believe in building strong, lasting relationships and fostering a vibrant sense of community among our stakeholders through empathy, collaboration, and mutual growth.`,
    },
  ];

  const handleScroll = () => scroll.scrollToBottom();
  return (
    <MainContainer>
      <div className="py-10 md:py-0 md:pb-10 relative">
        <ResponsiveWrapper>
          <div className="text-center">
            <h1 className="text-3xl md:text-6xl font-Nunito font-bold mt-6 leading-tight md:leading-20">
              All Your Needs In <span className="text-mainBlue">Olakz</span>
            </h1>
            <p className="text-base md:text-xl mt-2 md:mt-4 max-w-xs sm:max-w-md md:max-w-[50vw] mx-auto">
              Olakz app, endless possibilities: food delivery, marketplace shopping, vendor sales,
              ride-hailing, and fleet management. Get everything you need, in one place.
            </p>
            <p
              onClick={handleScroll}
              className="text-base cursor-pointer md:text-xl mt-2 md:mt-4 max-w-xs sm:max-w-md md:max-w-[50vw] mx-auto text-mainBlue font-bold"
            >
              Download now!
            </p>
          </div>
        </ResponsiveWrapper>
      </div>

      <div className="font-Sansation relative overflow-hidden">
        {/* <Image
          alt="Background"
          src={mapBg}
          className="absolute inset-0 w-full h-full object-cover opacity-40 -z-10"
        /> */}

        <div className="max-w-[70rem] mx-auto p-0 relative z-10">
          <Image alt="Hero" src={servicesHero} className="w-full h-auto" />
        </div>
      </div>

      <div className="bg-[#001027] w-full p-2 sm:p-4 text-white">
        <ResponsiveWrapper className="grid grid-cols-1 lg:grid-cols-[40%_60%] gap-8 py-8">
          <div className="flex flex-col gap-6 md:gap-8 mb-8 lg:mb-0">
            <div>
              <Button className="bg-[#EA0386]">Our Values</Button>
            </div>
            <h1 className="text-2xl md:text-4xl font-semibold">
              A journey that expands alongside your growth and resources
            </h1>
            <p className="text-base md:text-lg">
              Olakz app, endless possibilities: food delivery, marketplace shopping, vendor sales,
              ride-hailing, and fleet management. Get everything you need, in one place. Download
              now!
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {valueItems.map((item, i) => (
              <div
                key={i}
                className={`p-4 rounded-lg ${
                  i === 0 ? "bg-[#0879FF] text-white" : "bg-white text-black"
                }`}
              >
                <h2 className="text-lg md:text-xl font-semibold mb-2">{item.title}</h2>
                <p className={`text-xs md:text-lg mt-4 ${i === 0 ? "text-white" : "text-black"}`}>
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </ResponsiveWrapper>
      </div>

      <EverydayEssentials />
      <EmpoweringMobility />
      <FleetOperations />
      <Testimonials />
      <ResponsiveWrapper>
        <DownloadApp />
      </ResponsiveWrapper>
    </MainContainer>
  );
}
