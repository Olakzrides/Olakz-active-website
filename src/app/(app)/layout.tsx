"use client";
import { AnimatePresence } from "framer-motion";
import { Loader } from "@/components/molecules/Loader";
import React from "react";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const timeout = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timeout);
  }, []);
  return (
    <div className={``}>
      {loading ? <Loader /> : <AnimatePresence mode="wait">{children}</AnimatePresence>}
    </div>
  );
}
