"use client";
import { ResponsiveWrapper } from "@/components/atoms/ResponsiveWrapper";
import { DownloadApp } from "@/components/molecules/DownloadApp";
import { MainContainer } from "@/components/template/MainContainer";
import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { z } from "zod";
import contactUsImage from "@/assets/images/contactUsImage.png";
import { FireIcon } from "@/assets/svg/FireIcon";
import Link from "next/link";
import { HiOutlineHome, HiOutlineMail, HiOutlinePhone } from "react-icons/hi";

const contactSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Invalid email address"),
  message: z.string().min(1, "Message is required"),
  agree: z.literal(true, { message: "You must agree to our privacy policy" }),
});

type ContactForm = z.infer<typeof contactSchema>;

export default function ContactPage() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isSubmitSuccessful },
    reset,
  } = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactForm) => {
    console.log(data);
    reset();
  };

  return (
    <MainContainer>
      <section className="py-10 md:py-16 bg-[#F8FAFF]">
        <ResponsiveWrapper>
          <div className="text-center mb-10">
            <p className="bg-[#8181812E] inline-flex px-3 py-1 rounded-full items-center gap-2 border text-sm md:text-base text-center w-fit z-10">
              <FireIcon />
              Contact
            </p>

            <h1 className="text-2xl md:text-4xl font-bold mt-2">
              Get in touch with our team
            </h1>
            <p className="text-gray-500 mt-2">
              We have the team and know-how to help you scale 10X faster
            </p>
          </div>
          <div className="bg-[#B7D7FF] rounded-3xl p-4 md:p-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left: Contact Form */}
            <div className="bg-white rounded-2xl p-6 md:p-10 flex flex-col justify-center">
              <h2 className="text-xl md:text-2xl font-bold mb-2">
                Let&apos;s Chat, Reach out to us
              </h2>
              <p className="text-gray-600 mb-6">
                Have questions or feedback? We are here to help.
                <br />
                Send us a message and we&apos;ll respond within 24 hours
              </p>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="flex gap-3 flex-col sm:flex-row">
                  <div className="flex-1">
                    <label className="block text-sm font-medium mb-1">
                      First name
                    </label>
                    <input
                      type="text"
                      {...register("firstName")}
                      className="w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-mainBlue"
                    />
                    {errors.firstName && (
                      <span className="text-xs text-red-500">
                        {errors.firstName.message}
                      </span>
                    )}
                  </div>
                  <div className="flex-1">
                    <label className="block text-sm font-medium mb-1">
                      Last name
                    </label>
                    <input
                      type="text"
                      {...register("lastName")}
                      className="w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-mainBlue"
                    />
                    {errors.lastName && (
                      <span className="text-xs text-red-500">
                        {errors.lastName.message}
                      </span>
                    )}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    {...register("email")}
                    className="w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-mainBlue"
                  />
                  {errors.email && (
                    <span className="text-xs text-red-500">
                      {errors.email.message}
                    </span>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    {...register("message")}
                    className="w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-mainBlue resize-none"
                  />
                  {errors.message && (
                    <span className="text-xs text-red-500">
                      {errors.message.message}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    {...register("agree")}
                    id="agree"
                    className="accent-mainBlue"
                  />
                  <label htmlFor="agree" className="text-xs">
                    I agree to our friendly{" "}
                    <Link
                      href="/privacy-policy"
                      className="underline text-mainBlue"
                    >
                      privacy policy
                    </Link>
                  </label>
                </div>
                {errors.agree && (
                  <span className="text-xs text-red-500 block">
                    {errors.agree.message}
                  </span>
                )}
                <button
                  type="submit"
                  className="w-full bg-mainBlue text-white py-2 rounded-lg font-semibold mt-2 hover:bg-blue-700 transition"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </button>
                {isSubmitSuccessful && (
                  <span className="text-green-600 text-sm block mt-2">
                    Message sent successfully!
                  </span>
                )}
              </form>
            </div>

            <div className="flex flex-col gap-6 justify-center">
              <div className="bg-white rounded-2xl flex flex-col items-center justify-center p-6 md:p-10">
                <Image
                  src={contactUsImage}
                  alt="Contact Person"
                  className="w-full max-w-xs md:max-w-sm lg:max-w-md h-auto object-cover rounded-xl mb-4"
                />
              </div>
              <div className="bg-white rounded-2xl p-6 md:p-8 flex flex-col gap-4">
                <h3 className="text-lg font-semibold mb-2">
                  Contact Information
                </h3>
                <div className="flex items-start gap-3">
                  <span className="mt-1">
                    <HiOutlineMail className="text-mainBlue text-2xl" />
                  </span>
                  <div>
                    <div className="font-semibold">Email</div>
                    <div className="text-sm text-gray-700 break-all">
                      contacts@olakzrides.com
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="mt-1">
                    <HiOutlinePhone className="text-mainBlue text-2xl" />
                  </span>
                  <div>
                    <div className="font-semibold">Phone</div>
                    <div className="text-sm text-gray-700">240-821-4822</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="mt-1">
                    <HiOutlineHome className="text-mainBlue text-2xl" />
                  </span>
                  <div>
                    <div className="font-semibold">Address</div>
                    <div className="text-sm text-gray-700 break-all">
                      @olakzrides.com
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ResponsiveWrapper>
      </section>
      <section className="py-10 md:py-16 bg-white">
        <ResponsiveWrapper>
          <DownloadApp />
        </ResponsiveWrapper>
      </section>
    </MainContainer>
  );
}
