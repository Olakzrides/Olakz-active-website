import * as React from "react";
import { ResponsiveWrapper } from "../atoms/ResponsiveWrapper";
import { Logo } from "@/assets/svg/logo";
import Link from "next/link";
import playstore from "@/assets/images/Playstore.png";
import appstore from "@/assets/images/AppStore.png";
import instagram from "@/assets/images/instagram.png";
import twitter from "@/assets/images/twitter.png";
import facebook from "@/assets/images/facebook.png";
import Image from "next/image";
import { Element, scroller } from "react-scroll";
import bg from "@/assets/images/downloadAppBg.png";
import { animateScroll as scroll, scrollSpy } from "react-scroll";
export interface IFooterProps {}

export function Footer(props: IFooterProps) {
  const handleScroll = () => scroll.scrollToBottom();
  const items = [
    {
      header: "Company",
      items: [
        { name: "About", route: "/about-us" },
        { name: "Features", route: "/" },
        { name: "Testimonials", route: "/" },
      ],
    },
    // {
    //   header: "Features",
    //   items: [
    //     { name: "Users", route: "/" },
    //     { name: "Riders", route: "/" },
    //     { name: "Vendors", route: "/" },
    //     { name: "Fleet Owners", route: "/" },
    //   ],
    // },
    {
      header: "Resources",
      items: [
        { name: "FAQ", route: "/faq" },
        { name: "Services", route: "/services" },
        { name: "Terms & Condition", route: "/terms" },
        { name: "Privacy Policy", route: "/privacy-policy" },
      ],
    },
  ];
  return (
    <div className=" bg-[#21221F] relative overflow-hidden p-10 md:p-20 mt-5 md:mt-10 font-Nunito">
      <Element name="footer" />
      {/* <ResponsiveWrapper>
        <footer className="">
          <div className="flex text-white gap-4">
            <div className="flex-2">
              <Logo />
              <p className="mt-4">
                We offer convenient rides at your fingertips. With a commitment to safety, comfort,
                and efficiency, we strive to make every journey with us a smooth and enjoyable one.
              </p>
              <div className="flex gap-2 mt-4">
                <Image src={instagram} alt="playstore" className="w-[30px]" />
                <Image src={facebook} alt="playstore" className="w-[30px]" />
                <Image src={twitter} alt="playstore" className="w-[30px]" />
              </div>
            </div>

            {items.map((item, i) => {
              return (
                <div className="flex-1" key={i}>
                  <h3 className="font-semibold">{item.header}</h3>
                  <div className="grid  gap-4 mt-6">
                    {item.items.map((items, n) => {
                      return (
                        <Link
                          key={n}
                          className=" block hover:text-neutral-400 transition-all duration-300"
                          href={items.route}
                        >
                          {items.name}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              );
            })}
            <div className="flex-1">
              <h3 className="font-semibold">Install App</h3>
              <div className="mt-6 grid gap-4">
                <Image src={playstore} alt="playstore" className="w-[150px]" />
                <Image src={appstore} alt="appstore" className="w-[150px]" />
              </div>
            </div>
          </div>
          <hr className="border my-6 border-gray-500" />
          <p className=" text-gray-500 text-sm mt-8 text-center">
            © Copyright 2025, All Rights Reserved
          </p>
        </footer>
      </ResponsiveWrapper> */}

      <Image
        src={bg}
        className=" object-cover opacity-30 w-full h-full"
        alt="background-image"
        fill
      />
      <footer className="">
        <div className="flex flex-col gap-8 text-white md:flex-row md:gap-4 relative z-10">
          <div className="flex-2">
            <Logo />
            <p className="text-base lg:text-xl mt-4 md:mt-8 max-w-md md:max-w-lg lg:max-w-none">
              We offer convenient rides at your fingertips. With a commitment to safety, comfort,
              and efficiency, we strive to make every journey with us a smooth and enjoyable one.
            </p>
            <div className="flex gap-2 mt-4">
              <Image src={instagram} alt="instagram" className="w-[30px]" />
              <Image src={facebook} alt="facebook" className="w-[30px]" />
              <Image src={twitter} alt="twitter" className="w-[30px]" />
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 text-white flex-[1.5]">
            {items.map((item, i) => (
              <div className="flex-1" key={i}>
                <h3 className="text-[16px] font-semibold">{item.header}</h3>
                <div className="grid gap-2 mt-4">
                  {item.items.map((items, n) => (
                    <Link
                      key={n}
                      className="block hover:text-neutral-400 transition-all duration-300"
                      href={items.route}
                    >
                      {items.name}
                    </Link>
                  ))}
                </div>
              </div>
            ))}

            <div className="flex-1 mt-8 md:mt-0">
              <h3 className="font-semibold">Install App</h3>
              <div className="mt-6 grid gap-4">
                <Link
                  href="https://play.google.com/store/apps/details?id=com.olakzrides.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  role="button"
                  tabIndex={0}
                  aria-label="Get it on Google Play"
                  className="focus:outline-none focus:ring-2 focus:ring-[#FFD60A] rounded transition-transform hover:scale-105"
                >
                  <Image className="w-[150px]" alt="Get it on Google Play" src={playstore} />
                </Link>
                <Link
                  href="https://apps.apple.com/us/app/olakz-rides/id6475198461?platform=iphone"
                  target="_blank"
                  rel="noopener noreferrer"
                  role="button"
                  tabIndex={0}
                  aria-label="Download on the App Store"
                  className="focus:outline-none focus:ring-2 focus:ring-[#FFD60A] rounded transition-transform hover:scale-105"
                >
                  <Image className="w-[150px]" alt="Download on the App Store" src={appstore} />
                </Link>
              </div>
            </div>
          </div>
        </div>
        <hr className="border my-6 border-gray-500" />
        <p className="text-gray-500 text-sm mt-8 text-center">
          © Copyright 2025, All Rights Reserved
        </p>
      </footer>
    </div>
  );
}
