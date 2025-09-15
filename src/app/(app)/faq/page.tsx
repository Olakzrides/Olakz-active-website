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
        answer: "",
      },
      {
        question: "How do I sign up as a new user?",
        answer:
          "Download our app or visit our website, click 'Sign Up,' and follow the prompts to register using your phone number or email.",
      },
      {
        question: "What services do you offer?",
        answer: "",
      },
      {
        question: "Where do you operate?",
        answer: "",
      },
      {
        question: "How can I contact customer support?",
        answer: "",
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
        answer: "",
      },
      {
        question: "Can I track my delivery in real time/Where do you operate?",
        answer: "",
      },
      {
        question: "What happens if my item is lost or damaged during delivery?",
        answer: "",
      },
    ],
  },
  {
    section: "Payment & Pricing",
    items: [
      {
        question: "What payment methods do you accept?",
        answer:
          "We accept debit/credit cards, mobile wallets, and cash (where available).",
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

            <h1 className="text-2xl md:text-4xl font-bold mb-2 mt-3">
              Frequently asked questions
            </h1>
            <p className="text-gray-500">
              Have questions? We&apos;ve answered the most common ones to help
              you get sorted faster.
            </p>
          </div>
          <div className="mx-auto w-full max-w-2xl flex flex-col gap-8">
            {faqData.map((section, sIdx) => (
              <div key={section.section}>
                <h2 className="text-lg md:text-xl font-semibold mb-3">
                  {section.section}
                </h2>
                <Accordion
                  type="single"
                  collapsible
                  className="flex flex-col gap-2"
                >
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
