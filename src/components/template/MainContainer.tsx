"use client";
import * as React from "react";
import Nav from "../nav/Nav";
import { Footer } from "../footer/Footer";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";

export interface IMainContainerProps {
  children: React.ReactNode;
  className?: string;
}

export function MainContainer({ children, className }: IMainContainerProps) {
  const pathname = usePathname();
  return (
    <motion.div
      initial={{ opacity: 0, translateY: -200 }}
      animate={{ opacity: 1, translateY: 0, transition: { duration: 1, ease: "easeInOut" } }}
      exit={{ opacity: 0, translateY: -200 }}
      key={pathname}
      className={"font-Nunito"}
    >
      <Nav />
      <div>{children}</div>
      <Footer />
    </motion.div>
  );
}
