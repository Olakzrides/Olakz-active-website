import marketPlace from "@/assets/images/marketPlace.png";
import olakzDelivery from "@/assets/images/olakzDelivery.png";
import olakzVendors from "@/assets/images/olakzVendors.png";
import olakzRide from "@/assets/images/rideWithOlakz.png";
import Image from "next/image";
import { ResponsiveWrapper } from "../atoms/ResponsiveWrapper";
import { Button } from "../ui/button";

export function EmpoweringMobility() {
  const items = [
    {
      title: "Ride with Olakz",
      img: olakzRide,
      text: "Experience the ultimate in convenience, safety, and reliability. Seamless ride-hailing, real-time updates, and trusted drivers at your fingertips.",
    },
    {
      title: "Olakz Vendors",
      img: olakzVendors,
      text: "Unlock new business opportunities and drive growth with Olakz. Expand your reach, boost visibility, and get dedicated support to optimize your business.",
    },
  ];

  return (
    <div className="relative">
      <ResponsiveWrapper>
        <div className="text-center max-w-full md:max-w-[80%] mx-auto">
          <h1 className="text-2xl sm:text-4xl md:text-6xl font-Nunito font-bold leading-tight md:leading-20">
            Empowering <span className="text-mainBlue">Mobility</span>. Enriching{" "}
            <span className="text-[#EA0386]">Lives</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl mt-6 md:mt-8">
            Life just got a whole lot easier! Get a ride to work, send packages across town, indulge
            in your favorite food from Olakz Food, discover great deals on our marketplace, stay
            connected with affordable airtime, and explore more – all with just a few taps on your
            phone.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-14 my-8">
          {items.map((item, i) => {
            return (
              <div
                className="bg-[#001027] text-white px-4 pt-8 md:pt-10 rounded-t-2xl flex flex-col h-full"
                key={i}
              >
                <div className="px-2 sm:px-4 flex flex-col flex-1">
                  <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-center">
                    {item.title}
                  </h1>
                  <p className="text-center mt-4 mx-auto max-w-full sm:max-w-[80%] text-sm sm:text-base md:text-lg">
                    {item.text}
                  </p>
                  <div className="flex justify-center mt-2">
                    <Button
                      variant="secondary"
                      className=" border border-white text-white bg-transparent hover:bg-transparent mt-4"
                    >
                      Check out
                    </Button>
                  </div>
                  <Image
                    src={item.img}
                    alt={item.title}
                    className="w-[80%] mx-auto mt-4 aspect-[9/8] hover:scale-[1.02] transition-all duration-300 cursor-pointer"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </ResponsiveWrapper>
    </div>
  );
}
