import Image from "next/image";
import Link from "next/link";
import { ResponsiveWrapper } from "@/components/atoms/ResponsiveWrapper";
import { MainContainer } from "@/components/template/MainContainer";
import appstore from "@/assets/images/AppStore.png";
import playstore from "@/assets/images/Playstore.png";
import headerImage from "@/assets/images/aboutUsHeaderImage.png";
import ceoImage from "@/assets/images/ceoImage.png";
import bgImage from "@/assets/images/background.png";
import { DownloadApp } from "@/components/molecules/DownloadApp";
import { Button } from "@/components/ui/button";

export default function AboutUs() {
  return (
    <MainContainer>
      <section className="bdg-[#181A20] bg-black  py-16 relative">
        <Image
          alt="Background"
          src={bgImage}
          className="absolute inset-0 w-full h-full object-cover opacity-70 "
        />
        <ResponsiveWrapper className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center relative z-10">
          <div className="relative">
            <div className="block md:hidden mb-4">
              <Button className="bg-[#EA0386] text-white px-6 py-2 text-base font-bold rounded-md shadow-lg mb-4">
                About us
              </Button>
            </div>
            <div className="relative w-fit mb-4">
              {/* Button: only visible on bigger screens */}
              <Button
                className="hidden md:inline-block bg-[#EA0386] hover:bg-[#EA0386] text-white px-3 text-sm font-bold rounded-md rotate-[20deg] shadow-lg absolute -top-10 -right-20"
                style={{ zIndex: 2 }}
              >
                About us
              </Button>
              <h1 className="text-[#0879FF] text-2xl md:text-6xl font-bold mb-8">WHO WE ARE</h1>
            </div>

            <p className="text-white/80 mb-6 max-w-2xl text-[28px]">
              We&apos;re a team of innovators, entrepreneurs, and problem-solvers passionate about
              transforming the way people move, interact, and access various services.
            </p>
            <div className="flex gap-3 mt-6">
              <Link
                href="https://apps.apple.com/us/app/olakz-rides/id6475198461?platform=iphone"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Download on the App Store"
                className="focus:outline-none focus:ring-2 focus:ring-mainBlue rounded transition-transform hover:scale-105"
              >
                <Image src={appstore} alt="App Store" className="w-[140px] md:w-[161px]" />
              </Link>
              <Link
                href="https://play.google.com/store/apps/details?id=com.olakzrides.app"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Get it on Google Play"
                className="focus:outline-none focus:ring-2 focus:ring-mainBlue rounded transition-transform hover:scale-105"
              >
                <Image src={playstore} alt="Play Store" className="w-[150px] md:w-[181px]" />
              </Link>
            </div>
          </div>
          {/* Right: Hero Image and caption */}
          <div className="flex flex-col items-center md:items-end gap-4 mt-8">
            <Image
              // src={olakzRide}
              src={headerImage}
              alt="About Hero"
              className="rounded-xl w-full max-w-xs md:max-w-xl"
            />
          </div>
        </ResponsiveWrapper>
      </section>

      {/* FOUNDER STORY */}
      <section className="bg-white py-10 md:py-16">
        <ResponsiveWrapper className="grid grid-cols-1 md:grid-cols-[450px_1fr] gap-10 items-center">
          {/* Founder Image */}
          <div className="max-w-sm w-full mx-auto md:mx-0 shadow-2xl">
            <Image
              src={ceoImage}
              alt="Mr Olalupo Kuye"
              className="rounded-lg w-full h-auto object-cover"
            />
          </div>

          {/* Story */}
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-mainBlue mb-2">Our Story</h2>
            <p className="text-gray-700 text-base md:text-xl leading-relaxed">
              Olakz was founded on the idea that technology can be a powerful tool for improving
              people&apos;s lives. Our journey began with one simple goal: to make transportation
              and logistics more accessible, affordable, and sustainable for everyone. We&apos;re a
              growing team of individuals working together to bring this vision to life.
            </p>
          </div>
        </ResponsiveWrapper>
      </section>

      {/* MISSION & VISION */}
      <section className="bg-white py-10 md:py-16">
        <ResponsiveWrapper className="grid md:flex grid-cols-1 md:grid-cols-2 gap-10">
          {/* Mission */}
          <div className="bg-[#FFEDF5] rounded-xl p-6 md:p-10  justify-between flex-1">
            <h3 className="text-xl md:text-2xl font-bold text-[#EA0386] mb-4">Our Mission</h3>
            <p className="text-gray-700 text-base md:text-xl">
              At Olakz Ride, our mission is to provide safe, reliable, and efficient transportation
              solutions that connect people and communities. We&apos;re committed to creating
              exceptional value, delivering the highest standard of customer service, and promoting
              innovation and excellence, making a positive impact on the lives of our riders and
              drivers.
            </p>
          </div>
          {/* Vision */}
          <div className="bg-[#E6FFF3] rounded-xl p-6 md:p-10 justify-between flex-1">
            <h3 className="text-xl md:text-2xl font-bold text-[#00B86B] mb-4 ">Our Vision</h3>
            <p className="text-gray-700 text-base md:text-xl ">
              Our vision at Olakz Ride is to be the leading transportation platform in Africa,
              revolutionizing the way people move and connect. We envision a future where mobility
              is accessible, affordable, and sustainable, empowering individuals, communities, and
              economies to thrive.
            </p>
          </div>
        </ResponsiveWrapper>
      </section>

      <ResponsiveWrapper>
        <DownloadApp />
      </ResponsiveWrapper>
    </MainContainer>
  );
}
