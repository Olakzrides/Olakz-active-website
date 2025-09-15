import marketPlace from "@/assets/images/marketPlace.png";
import olakzDelivery from "@/assets/images/olakzDelivery.png";
import olakzFood from "@/assets/images/olakzFood.png";
import olakzRide from "@/assets/images/olakzRide.png";
import Image from "next/image";
import { ResponsiveWrapper } from "../atoms/ResponsiveWrapper";
import { Button } from "../ui/button";

export function EverydayEssentials() {
  const items = [
    {
      title: "Olakz Ride",
      img: olakzRide,
      text: "Olakz Ride offers unparalleled convenience, safety, and reliability. Reach your destination exactly when you need to with our seamless ride-hailing service, real-time updates, and trusted drivers.",
    },
    {
      title: "Olakz Delivery",
      img: olakzDelivery,
      text: "Send packages, food, or anything in between with Olakz Delivery – your trusted partner for fast, secure, and hassle-free services. We've got you covered.",
    },
    {
      title: "Olakz Food",
      img: olakzFood,
      text: "Indulge in your favourite dishes, from local flavours to global cuisine, with Olakz Food. Fast, fresh, and delivered right to your doorstep – enjoy the taste, every time!",
    },
    {
      title: "Market Place",
      img: marketPlace,
      text: `Unlock amazing deals and discounts on Olakz Marketplace, where you can find everything you need and want. Shop with confidence, and enjoy a seamless online shopping experience`,
    },
  ];

  return (
    <div className="py-10 md:py-20 relative">
      <ResponsiveWrapper>
        <div className="text-center max-w-full md:max-w-[80%] mx-auto">
          <h1 className="text-2xl sm:text-4xl md:text-6xl font-Nunito font-bold mt-6 leading-tight md:leading-20">
            Everyday Essentials, <span className="text-mainBlue">All in One Place.</span>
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
                className="bg-[#FFF0BF] px-4 pt-8 md:pt-10 rounded-t-2xl flex flex-col h-full"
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
                      className="border border-black bg-transparent hover:bg-transparent mt-4"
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
