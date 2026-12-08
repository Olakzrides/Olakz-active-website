"use client";
import { Logo } from "@/assets/svg/logo";
import * as React from "react";
import { ResponsiveWrapper } from "../atoms/ResponsiveWrapper";
import { Button } from "../ui/button";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { containerVariants2, itemVariants, itemVariants2 } from "@/lib/framerConfig";
import { animateScroll as scroll, scrollSpy } from "react-scroll";

export default function Nav() {
  const navItems: { name: string; route: string }[] = [
    { route: "/", name: "Home" },
    { route: "/services", name: "Services" },
    { route: "/about-us", name: "About us" },
    { route: "/contact", name: "Contact" },
    { route: "/faq", name: "FAQ" },
  ];

  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = React.useState(false);

  const handleScroll = () => scroll.scrollToBottom();
  return (
    <div className="py-4 shadow-lg shadow-gray-100">
      <ResponsiveWrapper>
        <div className="flex justify-between items-center font-Sansation relative">
          <Logo />
          {/* Hamburger for mobile */}
          <button
            className="md:hidden flex flex-col justify-center items-center w-8 h-8"
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span
              className={`block h-1 w-6 bg-black rounded transition-all duration-300 ${
                menuOpen ? "rotate-45 translate-y-2" : ""
              }`}
            ></span>
            <span
              className={`block h-1 w-6 bg-black rounded my-1 transition-all duration-300 ${
                menuOpen ? "opacity-0" : ""
              }`}
            ></span>
            <span
              className={`block h-1 w-6 bg-black rounded transition-all duration-300 ${
                menuOpen ? "-rotate-45 -translate-y-2" : ""
              }`}
            ></span>
          </button>
          {/* Desktop nav */}
          <div className="hidden md:flex gap-12 mx-auto">
            {navItems.map((item, i) => {
              const isActive = pathname === item.route;
              return (
                <Link
                  href={item.route}
                  key={i}
                  className={`font-medium${isActive ? " text-mainBlue font-extrabold" : ""}`}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>
          <div className="my-auto hidden md:flex items-center gap-3">
            <Button asChild variant="outline" className="border-mainBlue text-mainBlue">
              <Link href="/ride">Book a Ride</Link>
            </Button>
            <Button onClick={handleScroll}>Download app</Button>
          </div>
          {/* Mobile nav */}
          <AnimatePresence>
            {menuOpen && (
              <motion.div
                variants={containerVariants2}
                initial="hidden"
                animate="visible"
                exit="hidden"
                className="absolute top-16 left-0 w-full bg-white shadow-2xl border border-gray-200 flex flex-col gap-4 px-6 py-6 z-50 md:hidden animate-fade-in"
              >
                {navItems.map((item, i) => {
                  const isActive = pathname === item.route;
                  return (
                    <motion.span variants={itemVariants2} key={i}>
                      <Link
                        href={item.route}
                        className={`font-medium${isActive ? " text-mainBlue" : ""}`}
                        onClick={() => setMenuOpen(false)}
                      >
                        {item.name}
                      </Link>
                    </motion.span>
                  );
                })}
                <Button asChild variant="outline" className="w-full mt-2 border-mainBlue text-mainBlue">
                  <Link href="/ride" onClick={() => setMenuOpen(false)}>Book a Ride</Link>
                </Button>
                <Button onClick={handleScroll} className="w-full">
                  Download app
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </ResponsiveWrapper>
    </div>
  );
}
