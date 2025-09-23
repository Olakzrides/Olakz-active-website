import { ResponsiveWrapper } from "@/components/atoms/ResponsiveWrapper";
import { MainContainer } from "@/components/template/MainContainer";
import Image from "next/image";
import head from "@/assets/images/head.png";
import Alipay from "@/assets/images/Alipay.png";
import AmazonPay from "@/assets/images/AmazonPay.png";
import Paypal from "@/assets/images/Paypal.png";
import SamsungPay from "@/assets/images/SamsungPay.png";
import Visa from "@/assets/images/Visa.png";
import Appstore from "@/assets/images/AppStore.png";
import Playstore from "@/assets/images/Playstore.png";
import Phones from "@/assets/images/phones.png";
import Marquee from "react-fast-marquee";
import { FireIcon } from "@/assets/svg/FireIcon";
import { StarIcon } from "@/assets/svg/StarIcon";
import { Services } from "@/components/molecules/Services";
import { WhyChooseUs } from "@/components/molecules/WhyChooseUs";
import { Testimonials } from "@/components/molecules/Testimonials";
import { DownloadApp } from "@/components/molecules/DownloadApp";
import Link from "next/link";

export default function Home() {
  const images = [Alipay, AmazonPay, Paypal, SamsungPay, Visa];
  return (
    <MainContainer>
      <div className="relative lg:min-h-[100vh] w-full bg-[#001B3B] font-Sansation overflow-hidden">
        <Image
          alt="img"
          className="object-fill brightness-75 w-full h-full absolute top-0 left-0"
          src={head}
        />
        <ResponsiveWrapper className="relative py-20 lg:py-0 grid grid-cols-1 lg:grid-cols-[50%_30%] items-center">
          <div className="text-center lg:text-start py-0 md:py-20 z-10">
            <p className="bg-[#8181812E] text-white py-2 px-4 rounded-full inline-flex items-center gap-2 text-sm md:text-base">
              <FireIcon />
              100% TRUSTED PLATFORM
            </p>
            <div className="text-3xl lg:text-6xl font-Nunito font-bold text-white mt-6 grid gap-4 md:gap-6 leading-tight lg:leading-20">
              <h1>ONE PLATFORM</h1>
              <h1>ONE SOLUTION</h1>
              <h1 className="text-[#FFD60A]">ENDLESS POSSIBILITIES</h1>
            </div>
            <p className="text-base lg:text-2xl mt-4 lg:mt-6 text-white max-w-xs sm:max-w-md md:max-w-lg lg:max-w-none mx-auto lg:mx-0">
              Streamline logistics, boost efficiency. One platform for vendors, users, and fleets.
              Track, manage, and deliver with ease
            </p>
            <div className="flex flex-row items-center justify-center lg:justify-start gap-4 mt-8 lg:mt-10">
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
                <Image
                  className="w-[140px] md:w-[161px]"
                  alt="Get it on Google Play"
                  src={Playstore}
                />
              </Link>
            </div>
            <div className="flex flex-row items-center justify-center lg:justify-start gap-4 mt-8 lg:mt-10">
              <p className="text-base md:text-xl text-white">
                Excellent <span className="text-[#68AB74]"> 4.9 out of 5 </span>
              </p>
              <div className="flex gap-1 md:gap-2">
                {Array.from({ length: 5 }).map((item, i) => {
                  return <StarIcon key={i} />;
                })}
              </div>
            </div>
          </div>
        </ResponsiveWrapper>
        <div className="hidden lg:block z-10">
          <Image
            src={Phones}
            alt="phones"
            className="w-[1200px] absolute z-10 top-0 right-0 translate-x-100 -translate-y-16"
          />
        </div>
      </div>
      <div className="relative z-20 bg-[#005AC5] py-6 w-full -mt-2 lg:-mt-8">
        <Marquee className="flex gap-10">
          {images.map((item, i) => {
            return <Image alt="image" key={i} src={item} className="w-24 md:w-32 mr-24 md:mr-48" />;
          })}
        </Marquee>
      </div>
      <Services />
      <WhyChooseUs />
      <Testimonials />
      <ResponsiveWrapper>
        <DownloadApp />
      </ResponsiveWrapper>
    </MainContainer>
  );
}
