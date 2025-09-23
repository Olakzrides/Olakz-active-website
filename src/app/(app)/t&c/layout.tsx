import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Ekeoam - Terms and Conditions",
  description: "Your one stop platform for Investment",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <div>{children}</div>;
}
