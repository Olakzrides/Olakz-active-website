"use client";
import Nav from "@/components/nav/Nav";
import { Footer } from "@/components/footer/Footer";
import { AuthProvider } from "@/lib/auth/AuthProvider";

/** Booking pages: sign-in, book a ride, trip, my rides. No intro loader here. */
export default function BookingLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <div className="font-Nunito min-h-screen bg-[#F8FAFF]">
        <Nav />
        <main>{children}</main>
        <Footer />
      </div>
    </AuthProvider>
  );
}
