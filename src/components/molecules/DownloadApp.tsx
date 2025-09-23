import * as React from "react";
import bg from "@/assets/images/downloadAppBg.png";
import Image from "next/image";
import Link from "next/link";
import Playstore from "@/assets/images/Playstore.png";
import Appstore from "@/assets/images/AppStore.png";
import { FaStar } from "react-icons/fa";
import appScreens from "@/assets/images/phones.png";
export interface IDownloadAppProps {
  className?: string;
}

export function DownloadApp(props: IDownloadAppProps) {
  return (
    <div className="relative rounded-4xl overflow-hidden text-white font-Nunito hover:scale-[1.02] transition-all duration-300 cursor-pointer ">
      <Image src={bg} className=" object-cover" alt="background-image" fill />

      <div className="relative z-10 w-full lg:w-[60%] py-6 px-10 lg:px-15 sm:p-10 lg:p-20">
        <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold leading-snug md:leading-normal text-center lg:text-start">
          Your Daily life,{" "}
          <Link className="text-mainBlue" href="/">
            Upgraded!
          </Link>{" "}
          Download{" "}
          <Link className="text-mainBlue" href="/">
            Olakz app
          </Link>{" "}
          now!
        </h1>
        <p className="mt-4 sm:mt-6 md:mt-8 text-base sm:text-lg md:text-xl leading-relaxed">
          Enjoy seamless life, simplified. Get more done with Olakz. Whether you&apos;re on the go,
          craving your favorite food, or managing shipments and vendor logistics, we&apos;ve
          streamlined it all for you.
        </p>
        <div className="flex flex-row items-center justify-center lg:justify-start gap-4 mt-8 md:mt-10">
          <Link
            href="https://apps.apple.com/us/app/olakz-rides/id6475198461?platform=iphone"
            target="_blank"
            rel="noopener noreferrer"
            role="button"
            tabIndex={0}
            aria-label="Download on the App Store"
            className="focus:outline-none focus:ring-2 focus:ring-[#FFD60A] rounded transition-transform hover:scale-105"
          >
            <Image
              className="w-[140px] md:w-[161px]"
              alt="Download on the App Store"
              src={Appstore}
            />
          </Link>
          <Link
            href="https://play.google.com/store/apps/details?id=com.olakzrides.app"
            target="_blank"
            rel="noopener noreferrer"
            role="button"
            tabIndex={0}
            aria-label="Get it on Google Play"
            className="focus:outline-none focus:ring-2 focus:ring-[#FFD60A] rounded transition-transform hover:scale-105"
          >
            <Image className="w-[140px] md:w-[161px]" alt="Get it on Google Play" src={Playstore} />
          </Link>
        </div>
        <div className="flex flex-row items-center justify-center lg:justify-start gap-4 pt-4">
          <p className="text-base md:text-xl text-white">
            Excellent <span className="text-[#68AB74]">4.9 out of 5</span>
          </p>
          <div className="flex gap-1.5">
            {Array.from({ length: 5 }).map((_, i) => {
              return <FaStar color="#FDC905" key={i} />;
            })}
          </div>
        </div>
      </div>
      <Image
        src={appScreens}
        className="hidden lg:block absolute -right-50 top-1/2 -translate-y-1/2 z-20 lg:w-4xl xl:4xl"
        alt="app screens"
      />
    </div>
  );
}
