import * as React from "react";
import { motion } from "framer-motion";
import { Logo } from "@/assets/svg/logo";

export function Loader() {
  return (
    <div className="w-screen h-screen flex items-center justify-center">
      <motion.span
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
        className=" animate-pulse"
      >
        <Logo />
      </motion.span>
    </div>
  );
}
