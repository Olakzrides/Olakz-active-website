"use client";
import { FireIcon } from "@/assets/svg/FireIcon";
import { ResponsiveWrapper } from "@/components/atoms/ResponsiveWrapper";
import { DownloadApp } from "@/components/molecules/DownloadApp";
import { MainContainer } from "@/components/template/MainContainer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FaMinus, FaPlus } from "react-icons/fa";

const faqData = [
  {
    section: "Accounts & Sign up",
    items: [
      {
        question: "How do I sign up as a vendor?",
        answer:
          "Go to the “Vendor” section, fill out your business information, upload the required documents, and submit. We’ll notify you once approved.",
      },
      {
        question: "How do I sign up as a new user?",
        answer:
          "Download our app or visit our website, click 'Sign Up,' and follow the prompts to register using your phone number or email.",
      },
      {
        question: "What services do you offer?",
        answer:
          "We offer on-demand delivery, ride-hailing, fleet management, and logistics support for individuals and businesses.",
      },
      {
        question: "Where do you operate?",
        answer:
          "We currently operate in all over Nigeria. You can check the app for available service locations.",
      },
      {
        question: "How can I contact customer support?",
        answer:
          "You can reach us through in-app chat, email at contacts@OlakzRides.com, or call our customer support line at [insert number].",
      },
    ],
  },
  {
    section: "Delivery services",
    items: [
      {
        question: "What types of deliveries do you handle?",
        answer:
          "We handle parcels, groceries, documents, food, retail items, and bulk goods - both personal and business deliveries.",
      },
      {
        question: "How do I request a delivery?",
        answer:
          "Open the app, tap “New Delivery,” enter pickup and drop-off addresses, select your delivery type, and confirm.",
      },
      {
        question: "Can I track my delivery in real time/Where do you operate?",
        answer: "Yes. You can track your delivery live through the app from pickup to drop-off.",
      },
      {
        question: "What happens if my item is lost or damaged during delivery?",
        answer:
          "Contact support immediately. We investigate such incidents and offer coverage on eligible deliveries based on our terms.",
      },
      {
        question: "What does your fleet management service include",
        answer:
          "We offer real-time vehicle tracking, driver analytics, route planning, maintenance alerts, and performance reports.",
      },
      {
        question: "Do you work with small businesses for fleet services?",
        answer:
          "Yes! We tailor flexible and affordable fleet solutions for small and medium-sized businesses.",
      },
      {
        question: "How can my business sign up for fleet services?",
        answer:
          "Visit our “Fleet Services” page, fill in your company details, and a representative will contact you to set up your account.",
      },
    ],
  },
  {
    section: "Ride-Hailing Services",
    items: [
      {
        question: "How do i book a ride?",
        answer:
          "Open the app, tap “Book a Ride,” set your pickup and destination, choose your ride type, and confirm.",
      },
      {
        question: "Are your drivers verified and trained?",
        answer:
          "Yes. All drivers undergo background checks, ID verification, and regular training before onboarding.",
      },
      {
        question: "Can i schedule a ride in advance?",
        answer:
          "Yes, you can schedule rides in advance by selecting your preferred time during booking.",
      },
    ],
  },
  {
    section: "Payment & Pricing",
    items: [
      {
        question: "What payment methods do you accept?",
        answer: "We accept debit/credit cards, mobile wallets, and cash (where available).",
      },
      {
        question: "How can I become a driver or delivery partner?",
        answer: "",
      },
      {
        question: "Do you have a referral or loyalty program?",
        answer: "",
      },
      {
        question: "How long does delivery usually take?",
        answer: "",
      },
    ],
  },
  {
    section: "Delivery Rules & Scheduling",
    items: [
      {
        question: "What items are restricted from delivery?",
        answer:
          "We do not deliver hazardous materials, weapons, illegal substances, perishable goods without packaging, or any item prohibited by law.",
      },
      {
        question: "Do you offer bulk delivery service?",
        answer:
          "Yes. We offer bulk and multi-drop delivery options for individuals and businesses. Contact us to learn more.",
      },
      {
        question: "How do i report a problem with a ride or delivery?",
        answer: "Use the “Report an Issue” option in the app or contact customer support directly.",
      },
      {
        question: "Is there insurance on goods in transit?",
        answer:
          "Yes, eligible items are covered by basic transit insurance. Please read our terms for coverage limits.",
      },
      {
        question: "How are delivery or ride fares calculated?",
        answer:
          "Fares are based on distance, time, service type, and current demand. An estimated cost is shown before confirmation",
      },
      {
        question: "Do you operate on weekends and public holidays?",
        answer: "Absolutely! Our services are available 7 days a week, including public holidays.",
      },
    ],
  },
  {
    section: "Account & Wallet",
    items: [
      {
        question: "How do i top up my wallet",
        answer:
          "Go to the Wallet section in the app, choose “Top Up,” select your amount and payment method, then confirm.",
      },
      {
        question: "How do i withdraw as a vendor?",
        answer:
          "From your vendor dashboard, go to “Withdraw Funds,” choose your amount and payment method, then confirm the transaction.",
      },
      {
        question: "How can i verify my identity?",
        answer:
          "Upload a valid government-issued ID, a selfie, and any required business documents (for vendors) in the app. Verification typically takes 24–48 hours.",
      },
    ],
  },
];

export default function FAQPage() {
  return (
    <MainContainer>
      <section className="bg-[#F5F5F5] py-10 md:py-16 min-h-[60vh]">
        <ResponsiveWrapper>
          <div className="text-center mb-10">
            <p className="bg-[#8181812E] inline-flex px-3 py-1 rounded-full items-center gap-2 border text-sm md:text-base text-center w-fit z-10">
              <FireIcon />
              Faq
            </p>

            <h1 className="text-2xl md:text-4xl font-bold mb-2 mt-3">Frequently asked questions</h1>
            <p className="text-gray-500">
              Have questions? We&apos;ve answered the most common ones to help you get sorted
              faster.
            </p>
          </div>
          <div className="mx-auto w-full max-w-2xl flex flex-col gap-8">
            {faqData.map((section, sIdx) => (
              <div key={section.section}>
                <h2 className="text-lg md:text-xl font-semibold mb-3">{section.section}</h2>
                <Accordion type="single" collapsible className="flex flex-col gap-2">
                  {section.items.map((item, i) => (
                    <AccordionItem
                      value={`item-${sIdx}-${i}`}
                      key={item.question}
                      className={`rounded-lg overflow-hidden border-0 ${
                        item.answer
                          ? "bg-[#E5E5E5] text-black data-[state=open]:bg-[#0076FF] data-[state=open]:text-white"
                          : "bg-[#E5E5E5] text-black"
                      }`}
                    >
                      <AccordionTrigger
                        className={`cursor-pointer w-full flex items-center justify-between px-4 py-3 text-left transition font-medium [&[data-state=open]]:bg-[#0076FF] [&[data-state=open]]:text-white [&[data-state=closed]]:bg-[#E5E5E5] [&[data-state=closed]]:text-black`}
                        disabled={!item.answer}
                      >
                        {item.question}
                        <span>
                          <span className="data-[state=open]:block hidden">
                            <FaMinus className="text-white" />
                          </span>
                          <span className="data-[state=closed]:block hidden">
                            <FaPlus className="text-[#6B7280]" />
                          </span>
                        </span>
                      </AccordionTrigger>
                      {item.answer && (
                        <AccordionContent className="px-4 pb-4 pt-1 text-sm text-white bg-[#0076FF]">
                          {item.answer}
                        </AccordionContent>
                      )}
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            ))}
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
// 'contacts@OlakzRides.com'
