"use client";
import { FireIcon } from "@/assets/svg/FireIcon";
import * as React from "react";
import bg from "@/assets/images/testimonialsBg.png";
import Image from "next/image";
import { ResponsiveWrapper } from "../atoms/ResponsiveWrapper";
import { Carousel, CarouselApi, CarouselContent, CarouselItem } from "../ui/carousel";
import { QuoteIcon } from "@/assets/svg/QuoteIcon";
import { CarouselNextIcon } from "@/assets/svg/CarouselNextIcon";
import { cn } from "@/lib/utils";
import { FaStar } from "react-icons/fa";
import chuks from "@/assets/images/chuks.png";
import tunde from "@/assets/images/tunde.png";
import usman from "@/assets/images/usman.png";
import Autoplay from "embla-carousel-autoplay";

export function Testimonials() {
  const [active, setActive] = React.useState(0);
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const items = [
    {
      name: "Tunde Ojo",
      img: tunde,
      desc: '"Food arrives quickly and piping hot. Tracking updates keep me informed. Getting food delivered with this app is an awesome experience."',
    },
    {
      name: "Usman Sanni",
      img: usman,
      desc: "I've been using this logistics app for my deliveries in Nigeria, and it has truly transformed my operations!",
    },
    {
      name: "Chuks Odums",
      img: chuks,
      desc: "The ability to track shipments and optimize routes has halved my delivery times. My customers are more satisfied than ever!",
    },
    {
      name: "Tunde Ojo",
      img: tunde,
      desc: '"Food arrives quickly and piping hot. Tracking updates keep me informed. Getting food delivered with this app is an awesome experience."',
    },
    {
      name: "Usman Sanni",
      img: usman,
      desc: "I've been using this logistics app for my deliveries in Nigeria, and it has truly transformed my operations!",
    },
    {
      name: "Chuks Odums",
      img: chuks,
      desc: "The ability to track shipments and optimize routes has halved my delivery times. My customers are more satisfied than ever!",
    },
  ];

  React.useEffect(() => {
    if (!api) {
      return;
    }

    // setCount(api.scrollSnapList().length)
    setCurrent(api.selectedScrollSnap() + 1);
    console.log(api.selectedScrollSnap());

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });
  }, [api]);

  console.log(current);

  return (
    <div className="py-10 font-Sansation relative">
      <Image
        alt="testimonials bg"
        className="object-cover w-full h-full absolute top-0 left-0 z-0"
        src={bg}
      />

      <ResponsiveWrapper className="relative z-10">
        <div className="text-center">
          <p className="bg-[#8181812E] inline-flex px-3 py-1 rounded-full items-center gap-2 border text-sm md:text-base text-center w-fit z-10">
            <FireIcon />
            TESTIMONIALS
          </p>
          <h1 className="text-2xl sm:text-4xl font-Nunito font-bold mt-6 grid gap-4 md:gap-6 leading-tight md:leading-20">
            GET TO KNOW OUR CLIENTS
          </h1>
        </div>

        <Carousel
          setApi={setApi}
          plugins={[Autoplay({ delay: 10000, stopOnInteraction: false })]}
          onChange={(item) => console.log(item)}
          className="my-5 md:my-12"
          opts={{ loop: true }}
        >
          <CarouselContent className="px-5 gap-5 sm:px-0 sm:gap-6">
            {items.map((item, i) => {
              const isActive = i + 1 == current;
              return (
                <CarouselItem
                  onClick={() => setActive(i)}
                  className={`${
                    isActive ? "bg-[#001C3E] shadow-sm text-white" : "hover:scale-[1.02]"
                  }  p-4 sm:p-8 md:p-12 rounded-2xl cursor-pointer basis-full sm:basis-1/2 lg:basis-1/3 grid gap-4 sm:gap-6  transition-all duration-300`}
                  key={i}
                >
                  <QuoteIcon />
                  <h1 className="text-base  md:text-lg">{item.desc}</h1>
                  <div className="flex gap-2 items-center">
                    <Image className="w-10 sm:w-12 md:w-14 rounded-full" alt="img" src={item.img} />
                    <div>
                      <div className="flex gap-1.5">
                        {Array.from({ length: 5 }).map((_, i) => {
                          return <FaStar color="#FDC905" key={i} />;
                        })}
                      </div>
                      <h3 className="mt-1 text-sm sm:text-base">{item.name}</h3>
                    </div>
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          {/* Hide next button on small screens */}
          <CarouselNextIcon
            className={cn(
              "absolute rounded-full z-20 hidden md:block",
              "top-1/2 right-0 -translate-y-1/2"
            )}
            onClick={() => api?.scrollNext()}
          />
        </Carousel>
      </ResponsiveWrapper>
    </div>
  );
}
