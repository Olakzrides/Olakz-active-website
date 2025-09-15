import fleetOperationsImg from "@/assets/images/fleetOperations.png";
import bg from "@/assets/images/fleetOperationsBg.png";
import Image from "next/image";
import Link from "next/link";
import { FaStar } from "react-icons/fa";
import { Button } from "../ui/button";
import { ResponsiveWrapper } from "../atoms/ResponsiveWrapper";
export interface IFleetOperationsProps {
  className?: string;
}

export function FleetOperations(props: IFleetOperationsProps) {
  return (
    <ResponsiveWrapper>
      <div className="relative rounded-b-none sm:rounded-b-4xl rounded-t-4xl sm:rounded-t-none overflow-hidden text-white font-Nunito hover:scale-[1.02] transition-all duration-300 cursor-pointer ">
        <Image src={bg} className=" object-cover" alt="background-image" fill />

        <div className="relative z-10 w-full lg:w-[50%] py-6 px-10 lg:px-15 sm:p-10 lg:p-20">
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold leading-snug md:leading-normal text-center lg:text-start">
            Fleet Operations With{" "}
            <Link className="text-mainBlue" href="/">
              Data Driven Insights
            </Link>{" "}
            now!
          </h1>
          <p className="mt-4 sm:mt-6 md:mt-8 text-base sm:text-lg md:text-xl leading-relaxed">
            Maximize efficiency, boost earnings, and streamline operations with Olakz. Enjoy
            real-time fleet management, data-driven insights, and optimized route planning.
          </p>
          <div className="flex flex-row items-center justify-center lg:justify-start gap-4 mt-8 md:mt-10">
            <Button className="bg-transparent border border-white text-white px-6 py-2 text-base font-bold rounded-md">
              Join us
            </Button>
          </div>
        </div>
        <Image
          src={fleetOperationsImg}
          className="hidden lg:block absolute -right-72 top-1/2 -translate-y-1/2 z-20 lg:w-5xl xl:4xl"
          alt="app screens"
        />
      </div>
    </ResponsiveWrapper>
  );
}
