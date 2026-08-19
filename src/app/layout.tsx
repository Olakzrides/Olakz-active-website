import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://olakz-active-website-8625.vercel.app"),
  title: "Olakz – Food Delivery, Marketplace Shopping, Ride-Hailing & More",
  description:
    "Olakz offers endless possibilities: food delivery, marketplace shopping, vendor sales, ride-hailing, and fleet management – all in one place.",
  keywords:
    "Olakz, food delivery, marketplace shopping, ride-hailing, vendor sales, fleet management, super app",
  openGraph: {
    title: "Olakz – Endless Possibilities",
    description:
      "Get everything you need in one place: food delivery, marketplace shopping, vendor sales, ride-hailing, and fleet management.",
    type: "website",
    url: "https://olakz-active-website-8625.vercel.app",
    images: [
      {
        url: "/hero.jpg",
        width: 375,
        height: 360,
        alt: "Olakz – Food Delivery, Marketplace Shopping, Ride-Hailing & More",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: [
      {
        url: "/hero.jpg",
        width: 375,
        height: 360,
        alt: "Olakz – Food Delivery, Marketplace Shopping, Ride-Hailing & More",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=Epilogue:ital,wght@0,100..900;1,100..900&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Boldonse&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,100..900;1,100..900&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Mukta+Malar:wght@200;300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        ></link>
        <link
          href="https://fonts.googleapis.com/css2?family=Sansation:ital,wght@0,300;0,400;0,700;1,300;1,400;1,700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&family=Sansation:ital,wght@0,300;0,400;0,700;1,300;1,400;1,700&display=swap"
          rel="stylesheet"
        ></link>
        <link
          href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&family=Nunito:ital,wght@0,200..1000;1,200..1000&family=Sansation:ital,wght@0,300;0,400;0,700;1,300;1,400;1,700&display=swap"
          rel="stylesheet"
        ></link>
      </head>
      <body className={``}>{children}</body>
    </html>
  );
}

<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "MobileApplication",
      name: "Olakz App",
      operatingSystem: "iOS, Android",
      applicationCategory: "LifestyleApplication",
      description:
        "Food delivery, marketplace shopping, vendor sales, ride-hailing, and fleet management in one app.",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      downloadUrl: [
        "https://play.google.com/store/apps/details?id=com.olakzrides.app",
        "https://apps.apple.com/us/app/olakz-rides/id6475198461?platform=iphone",
      ],
    }),
  }}
/>;
