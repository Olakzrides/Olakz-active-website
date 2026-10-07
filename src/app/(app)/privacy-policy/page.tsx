"use client";
import { ResponsiveWrapper } from "@/components/atoms/ResponsiveWrapper";
import { MainContainer } from "@/components/template/MainContainer";
import { DownloadApp } from "@/components/molecules/DownloadApp";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function PrivacyPolicy() {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll("section[id]");
      let current = "";

      sections.forEach((section) => {
        const sectionTop = section.getBoundingClientRect().top;
        if (sectionTop <= 150) {
          current = section.getAttribute("id") || "";
        }
      });

      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <MainContainer>
      {/* Header Section */}
      <div className="bg-gradient-to-br from-[#001B3B] to-[#003875] py-16 lg:py-24">
        <ResponsiveWrapper>
          <div className="text-center text-white">
            <h1 className="text-4xl lg:text-6xl font-bold font-Nunito mb-4">
              Privacy Policy
            </h1>
            <p className="text-lg lg:text-xl text-gray-200 max-w-3xl mx-auto">
              Your privacy matters to us. Learn how we collect, use, and protect your personal
              information.
            </p>
            <p className="text-sm text-gray-300 mt-4">
              Last Updated: January 2026
            </p>
          </div>
        </ResponsiveWrapper>
      </div>

      {/* Main Content */}
      <ResponsiveWrapper className="py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8 lg:gap-12">
          {/* Table of Contents - Sticky Sidebar */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
              <h2 className="text-lg font-bold text-gray-900 mb-4 font-Nunito">
                Contents
              </h2>
              <nav className="space-y-2">
                {[
                  { id: "introduction", label: "Introduction" },
                  { id: "overview", label: "Overview" },
                  { id: "data-collection", label: "Data Collection & Uses" },
                  { id: "choice", label: "Choice & Transparency" },
                  { id: "legal", label: "Legal Information" },
                  { id: "contact", label: "Contact Us" },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`block w-full text-left px-3 py-2 rounded text-sm transition-colors ${
                      activeSection === item.id
                        ? "bg-[#005AC5] text-white font-semibold"
                        : "text-gray-600 hover:bg-gray-200 hover:text-gray-900"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>
            </div>
          </aside>

          {/* Privacy Policy Content */}
          <div className="prose prose-lg max-w-none">
            {/* Introduction */}
            <section id="introduction" className="mb-12 scroll-mt-24">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 font-Nunito">
                I. Introduction
              </h2>
              <div className="text-gray-700 space-y-4">
                <p>
                  When you use Olakzrides, you trust us with your personal data. We're committed to
                  keeping that trust. That starts with helping you understand our privacy practices.
                </p>
                <p>
                  This notice describes the personal data ("data") we collect, how it's used and
                  shared, and your choices regarding this data. We recommend that you read this
                  along with our privacy overview, which highlights information about our privacy
                  practices and provides summaries of the data we collect and how we use it.
                </p>
              </div>
            </section>

            {/* Overview */}
            <section id="overview" className="mb-12 scroll-mt-24">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 font-Nunito">
                II. Overview
              </h2>

              <h3 className="text-2xl font-semibold text-gray-900 mb-4 mt-8">A. Scope</h3>
              <div className="text-gray-700 space-y-4">
                <p className="font-semibold">
                  This notice applies to users of Olakzride apps, websites, and other services
                  globally.
                </p>
                <p>
                  This notice describes how Olakzrides and its affiliates collect and use data. This
                  notice applies to all Olakz Rides users globally, unless they use a service
                  covered by a separate privacy notice, such as Olakzrides Freight or Olakzrides
                  Carshare. This notice specifically applies to:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    <strong>Riders:</strong> those who request or receive transportation and related
                    services via their Olakzrides account.
                  </li>
                  <li>
                    <strong>Drivers:</strong> those who provide transportation to Riders
                    individually via their Olakzrides account or through partner transportation
                    companies.
                  </li>
                  <li>
                    <strong>Delivery persons:</strong> those who provide delivery services through
                    Olakzrides.
                  </li>
                  <li>
                    <strong>Guest users:</strong> those without an Olakzrides account who receive
                    ride and delivery services ordered by other Olakzrides account owners.
                  </li>
                  <li>
                    <strong>Order recipients:</strong> those who order food, groceries, or other
                    products through Olakzrides apps.
                  </li>
                  <li>
                    <strong>Borrowers:</strong> those who borrow a vehicle from an Owner through
                    Olakzrides Carshare.
                  </li>
                  <li>
                    <strong>Owners:</strong> those who make their vehicle(s) available to others
                    through Olakzrides Carshare.
                  </li>
                  <li>
                    <strong>Service providers:</strong> those who offer automotive services such as
                    car washing, mechanical repairs, vehicle sales, and spare parts through the
                    Olakzrides platform.
                  </li>
                  <li>
                    <strong>Service recipients:</strong> those who book automotive services such as
                    car washing, mechanical repairs, or purchase vehicles and spare parts through
                    Olakzrides.
                  </li>
                  <li>
                    <strong>Vendors:</strong> restaurants, merchants, and other businesses that
                    offer products or services through Olakzrides apps.
                  </li>
                </ul>
                <p>
                  All those subject to this notice are referred to as <strong>"users"</strong> in
                  this notice.
                </p>
                <div className="bg-blue-50 border-l-4 border-[#005AC5] p-4 my-6">
                  <p className="font-semibold text-gray-900">For users in Nigeria:</p>
                  <p className="text-gray-700">
                    Olakzrides processes the data of users in Nigeria on the grounds that it is
                    necessary to fulfill the terms of our agreements with those users or based on
                    their consent.
                  </p>
                </div>
              </div>
            </section>

            {/* Data Collection and Uses */}
            <section id="data-collection" className="mb-12 scroll-mt-24">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 font-Nunito">
                III. Data Collection and Uses
              </h2>

              <h3 className="text-2xl font-semibold text-gray-900 mb-4 mt-8">
                A. The Data We Collect
              </h3>
              <div className="text-gray-700 space-y-4">
                <p className="font-semibold">Olakzrides collects data:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>provided by users to Olakzrides</li>
                  <li>created during use of our services</li>
                  <li>from other sources</li>
                </ul>

                <h4 className="text-xl font-semibold text-gray-900 mt-6 mb-3">
                  1. Data Provided by Users
                </h4>
                <p>This includes:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    <strong>Account information:</strong> We collect data when users create or
                    update their Olakzrides accounts, including first and last name, email, phone
                    number, login credentials, address, profile picture, payment information, and
                    Olakz Wallet balance and transaction history.
                  </li>
                  <li>
                    <strong>Background check information (drivers and delivery persons):</strong>{" "}
                    Information submitted during the application process, such as driver history,
                    criminal record (where permitted by law), license status, and right to work.
                  </li>
                  <li>
                    <strong>Identity verification documents:</strong> Government-issued
                    identification such as driver's license or passports, and user-submitted photos
                    such as selfies and profile pictures.
                  </li>
                  <li>
                    <strong>Demographic data:</strong> Birth date/age, gender or occupation when
                    necessary to enable certain features.
                  </li>
                  <li>
                    <strong>Contact information:</strong> We may access your contacts (with your
                    permission) to help you quickly select phone numbers when purchasing airtime or
                    data bundles. Contact information is accessed but not stored on our servers.
                  </li>
                  <li>
                    <strong>User content:</strong> Data including chat logs and call recordings when
                    users contact customer support, provide ratings or feedback, or use features
                    that enable content uploads.
                  </li>
                </ul>

                <h4 className="text-xl font-semibold text-gray-900 mt-6 mb-3">
                  2. Data Created During Use of Our Services
                </h4>
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    <strong>Location data:</strong> We collect precise and approximate location data
                    from mobile devices when the Olakzrides app is running. For riders and order
                    recipients, this requires device permission.
                  </li>
                  <li>
                    <strong>Transaction information:</strong> We collect transaction details
                    including type of services, trip or order details, and payment information.
                  </li>
                  <li>
                    <strong>Usage data:</strong> Data about how users interact with our services,
                    including access dates and times, app features viewed, and system activity.
                  </li>
                  <li>
                    <strong>Device data:</strong> Information about devices used to access our
                    services, including hardware models, device identifiers, operating systems, and
                    mobile network data.
                  </li>
                  <li>
                    <strong>Communications data:</strong> Data regarding communications between
                    users enabled through Olakz Rides's apps, including recordings of phone calls
                    when users are notified in advance.
                  </li>
                </ul>

                <h4 className="text-xl font-semibold text-gray-900 mt-6 mb-3">
                  3. Data from Other Sources
                </h4>
                <p>These include data from:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Users participating in our referral programs</li>
                  <li>Account owners who request services for others</li>
                  <li>Users providing information in connection with claims or disputes</li>
                  <li>Business partners (payment providers, social media services, etc.)</li>
                  <li>
                    Service providers who help verify identity, background, and detect fraud
                  </li>
                  <li>Insurance, vehicle, or financial services providers</li>
                  <li>Law enforcement and government authorities</li>
                </ul>
              </div>

              <h3 className="text-2xl font-semibold text-gray-900 mb-4 mt-8">
                B. How We Use Data
              </h3>
              <div className="text-gray-700 space-y-4">
                <p>
                  Olakzrides uses data to enable reliable and convenient transportation, delivery,
                  and other products and services. We also use data:
                </p>

                <h4 className="text-xl font-semibold text-gray-900 mt-6 mb-3">
                  1. To Provide Our Services
                </h4>
                <p>Olakzrides uses data to:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Create and update accounts</li>
                  <li>
                    Enable transportation, delivery, bill payment services (including airtime, data
                    bundles, utility bills)
                  </li>
                  <li>
                    Use location data to navigate pickups and drop-offs, calculate ETAs, and track
                    progress
                  </li>
                  <li>Match available drivers and delivery persons to users requesting services</li>
                  <li>
                    Process payments and enable e-money products such as Olakzrides Money and Olakz
                    Wallet
                  </li>
                  <li>Facilitate insurance, vehicle, invoicing, or financing solutions</li>
                  <li>Provide trip or delivery updates and generate receipts</li>
                </ul>

                <h4 className="text-xl font-semibold text-gray-900 mt-6 mb-3">
                  2. Safety, Fraud Protection and Security
                </h4>
                <p>We use data to maintain safety and security, including:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    Verifying users' accounts, identity, and compliance with safety requirements
                  </li>
                  <li>Reviewing background checks (including criminal history where permitted)</li>
                  <li>
                    Using facial recognition technology to prevent fraudulent use of identification
                    photos and accounts (Real-Time ID Check)
                  </li>
                  <li>
                    Using object verification technology to verify safety gear usage (e.g., helmets)
                  </li>
                  <li>Detecting speeding, harsh braking, and potentially unsafe driving</li>
                  <li>Preventing and detecting fraud</li>
                  <li>
                    Predicting and avoiding pairings that may result in increased risk of conflict
                  </li>
                  <li>Providing live support from safety experts during trips or deliveries</li>
                </ul>

                <h4 className="text-xl font-semibold text-gray-900 mt-6 mb-3">
                  3. Customer Support
                </h4>
                <p>
                  We use information (including call recordings, chat logs, and dashcam footage) to
                  provide customer support, investigate concerns, and improve our support services.
                </p>

                <h4 className="text-xl font-semibold text-gray-900 mt-6 mb-3">
                  4. Research and Development
                </h4>
                <p>
                  We use data for analysis, machine learning, product development, research, and
                  testing to improve our services and develop new features.
                </p>

                <h4 className="text-xl font-semibold text-gray-900 mt-6 mb-3">
                  5. Enabling Communications Between Users
                </h4>
                <p>
                  We enable drivers to message riders to confirm pickups, riders to contact drivers
                  about lost items, and restaurants or delivery persons to contact order recipients.
                </p>

                <h4 className="text-xl font-semibold text-gray-900 mt-6 mb-3">
                  6. Marketing and Advertising
                </h4>
                <p>
                  Olakzrides uses data to market its services and those of partners. We use account,
                  location, device, usage data, and trip/order history to provide personalized ads
                  and marketing communications through:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Emails, text messages, push notifications, and in-app messages</li>
                  <li>Displaying Olakzrides advertising on third-party apps or websites</li>
                  <li>
                    Displaying third-party advertising in Olakzrides apps (including "Sponsored
                    Listings")
                  </li>
                  <li>Measuring the effectiveness of ads</li>
                </ul>

                <h4 className="text-xl font-semibold text-gray-900 mt-6 mb-3">
                  7. Non-Marketing Communications
                </h4>
                <p>
                  We may send surveys and communications regarding elections, ballots, referenda, and
                  other political processes that relate to our services.
                </p>

                <h4 className="text-xl font-semibold text-gray-900 mt-6 mb-3">
                  8. Legal Proceedings and Requirements
                </h4>
                <p>
                  We use data to investigate claims or disputes, satisfy legal requirements, and
                  respond to legal processes or governmental requests.
                </p>
              </div>

              <h3 className="text-2xl font-semibold text-gray-900 mb-4 mt-8">
                C. Cookies and Third-Party Technologies
              </h3>
              <div className="text-gray-700 space-y-4">
                <p>
                  Olakzrides and its partners use cookies and other identification technologies on
                  our apps, websites, emails, and online ads for purposes such as:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Authenticating users</li>
                  <li>Remembering user preferences and settings</li>
                  <li>Determining the popularity of content</li>
                  <li>Delivering and measuring the effectiveness of advertising campaigns</li>
                  <li>Analyzing site traffic and trends</li>
                </ul>
              </div>

              <h3 className="text-2xl font-semibold text-gray-900 mb-4 mt-8">
                D. Data Sharing and Disclosure
              </h3>
              <div className="text-gray-700 space-y-4">
                <p>Olakzrides may share data:</p>

                <h4 className="text-xl font-semibold text-gray-900 mt-6 mb-3">
                  1. With Other Users
                </h4>
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    Riders' first name, rating, and pickup/dropoff locations shared with drivers
                  </li>
                  <li>
                    Order recipients' first name, delivery address, and order information shared
                    with restaurants, merchants, and delivery persons
                  </li>
                  <li>
                    Drivers' and delivery persons' name, photo, vehicle details, location, and
                    rating shared with riders and order recipients
                  </li>
                  <li>Trip receipts with route information and charges</li>
                </ul>

                <h4 className="text-xl font-semibold text-gray-900 mt-6 mb-3">
                  2. At Users' Request or With Consent
                </h4>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Sharing ETA and location with friends or family</li>
                  <li>Sharing data with business partners and promotional partners</li>
                  <li>Emergency services (police, fire, ambulance)</li>
                  <li>Insurance companies for claims handling</li>
                  <li>Merchants or restaurants for loyalty programs</li>
                </ul>

                <h4 className="text-xl font-semibold text-gray-900 mt-6 mb-3">
                  3. With Subsidiaries and Affiliates
                </h4>
                <p>We share data with our subsidiaries and affiliates to provide our services.</p>

                <h4 className="text-xl font-semibold text-gray-900 mt-6 mb-3">
                  4. With Service Providers and Business Partners
                </h4>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Background check and identity verification providers</li>
                  <li>Cloud storage providers</li>
                  <li>Customer support platforms</li>
                  <li>Google (for Maps navigation and location features)</li>
                  <li>
                    <strong>Push notification services:</strong> Expo Push Notifications (iOS) and
                    Firebase Cloud Messaging (Android)
                  </li>
                  <li>Marketing partners and advertising networks</li>
                  <li>Research partners</li>
                  <li>Insurance and financing partners</li>
                  <li>
                    Automotive service providers (car wash, mechanics, dealers, spare parts
                    suppliers)
                  </li>
                </ul>

                <h4 className="text-xl font-semibold text-gray-900 mt-6 mb-3">
                  5. For Legal Reasons or in the Event of a Dispute
                </h4>
                <p>
                  We may share data if required by law, regulation, legal process, or governmental
                  request, or to protect rights, safety, or property. This includes sharing with law
                  enforcement, insurance companies, and in connection with mergers or acquisitions.
                </p>
              </div>

              <h3 className="text-2xl font-semibold text-gray-900 mb-4 mt-8">
                E. Data Retention and Deletion
              </h3>
              <div className="text-gray-700 space-y-4">
                <p>
                  Olakzrides retains user data for as long as necessary for the purposes described
                  above. For example:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Account data retained for the life of users' accounts</li>
                  <li>Trip/delivery location data retained for 7 years for tax compliance</li>
                  <li>Incomplete driver applications retained for 1 year</li>
                  <li>Rejected driver applications retained for 7 years</li>
                </ul>
                
                <h4 className="text-xl font-semibold text-gray-900 mt-6 mb-3">
                  Account Deletion Options
                </h4>
                <p>
                  Users can request account deletion through the following methods:
                </p>
                
                <div className="bg-blue-50 border-l-4 border-[#005AC5] p-4 my-4">
                  <p className="font-semibold text-gray-900 mb-2">Option 1: In-App Deletion</p>
                  <p className="text-gray-700">
                    Open the Olakz Rides app → Go to <strong>Profile</strong> → Scroll down and tap <strong>"Delete Account"</strong> button at the bottom of the screen.
                  </p>
                </div>

                <div className="bg-blue-50 border-l-4 border-[#005AC5] p-4 my-4">
                  <p className="font-semibold text-gray-900 mb-2">Option 2: Email Request</p>
                  <p className="text-gray-700">
                    Send an account deletion request to <a href="mailto:contacts@olakzrides.com" className="text-[#005AC5] hover:underline font-semibold">contacts@OlakzRides.com</a> with the subject line "Account Deletion Request" and include your registered email address or phone number. We will process your request within 48 hours.
                  </p>
                </div>

                <p className="mt-4">
                  After a deletion request, we generally delete data within 90 days for riders
                  and order recipients, except where retention is necessary for safety, security,
                  fraud prevention, legal compliance, or unresolved claims.
                </p>
              </div>
            </section>

            {/* Choice and Transparency */}
            <section id="choice" className="mb-12 scroll-mt-24">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 font-Nunito">
                IV. Choice and Transparency
              </h2>
              <div className="text-gray-700 space-y-4">
                <p>Olakzrides enables users to access and control their data through:</p>

                <h3 className="text-2xl font-semibold text-gray-900 mb-4 mt-8">
                  1. Privacy Settings
                </h3>
                <p>
                  The Account &gt; Settings &gt; Privacy menu allows users to control:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    <strong>Location data collection:</strong> Enable/disable location tracking
                    through device settings
                  </li>
                  <li>
                    <strong>Share Live Location:</strong> Control real-time location sharing with
                    drivers/delivery persons
                  </li>
                  <li>
                    <strong>Emergency Data Sharing:</strong> Enable sharing location and trip
                    details with emergency services
                  </li>
                  <li>
                    <strong>Notifications:</strong> Choose notification methods for account and trip
                    updates
                  </li>
                  <li>
                    <strong>Discounts and news:</strong> Control promotional push notifications
                  </li>
                  <li>
                    <strong>Restaurant/merchant communications:</strong> Opt-in/out of receiving
                    marketing from specific businesses
                  </li>
                </ul>

                <h3 className="text-2xl font-semibold text-gray-900 mb-4 mt-8">
                  2. Device Permissions
                </h3>
                <p>
                  Users can control app permissions through their device settings. Check available
                  settings on your device or with your device provider.
                </p>

                <h3 className="text-2xl font-semibold text-gray-900 mb-4 mt-8">
                  3. In-App Ratings
                </h3>
                <p>
                  After every trip, drivers and riders can rate each other on a scale from 1 to 5.
                  Users can view their average rating and rating breakdown in the app.
                </p>

                <h3 className="text-2xl font-semibold text-gray-900 mb-4 mt-8">
                  4. Marketing and Advertising Choices
                </h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    <strong>Personalized marketing:</strong> Choose whether to receive personalized
                    emails, push notifications, and in-app messages
                  </li>
                  <li>
                    <strong>Data sharing and tracking:</strong> Control whether Olakzrides shares
                    data with third parties for personalized ads
                  </li>
                  <li>
                    <strong>Personalized ads:</strong> Choose whether trip/order history is used to
                    personalize ads
                  </li>
                  <li>
                    <strong>Cookies:</strong> Control cookie usage through browser and device
                    settings
                  </li>
                </ul>

                <h3 className="text-2xl font-semibold text-gray-900 mb-4 mt-8">
                  5. User Data Requests
                </h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    <strong>Data access and portability:</strong> View and obtain copies of your
                    data through the app or website
                  </li>
                  <li>
                    <strong>Changing or updating data:</strong> Edit profile information through
                    Settings menu
                  </li>
                  <li>
                    <strong>Deleting data:</strong> Request account deletion through Privacy Center
                    or Privacy menus
                  </li>
                  <li>
                    <strong>Objections and restrictions:</strong> Request that we stop using or
                    limit use of your data
                  </li>
                  <li>
                    <strong>Complaints:</strong> File complaints with your local data protection
                    authority
                  </li>
                </ul>
              </div>
            </section>

            {/* Legal Information */}
            <section id="legal" className="mb-12 scroll-mt-24">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 font-Nunito">
                V. Legal Information
              </h2>

              <h3 className="text-2xl font-semibold text-gray-900 mb-4 mt-8">
                A. Data Controllers and Data Protection Officer
              </h3>
              <div className="text-gray-700 space-y-4">
                <p>
                  Olakzrides is controller of the data processed in connection with use of
                  Olakzrides services globally, except where it is joint controller with other
                  Olakzrides affiliates.
                </p>
              </div>

              <h3 className="text-2xl font-semibold text-gray-900 mb-4 mt-8">
                B. Legal Framework for Data Transfers
              </h3>
              <div className="text-gray-700 space-y-4">
                <p>
                  Olakzrides operates and processes user data globally. We comply with applicable
                  legal frameworks relating to data transfer. We are committed to protecting users'
                  personal data regardless of location, including:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Securing user data when in transit (through encryption) and at rest</li>
                  <li>Mandating company-wide training on privacy and data security</li>
                  <li>Implementing policies to limit access to and use of users' data</li>
                  <li>
                    Limiting government and law enforcement access except where required by law
                  </li>
                </ul>
              </div>

              <h3 className="text-2xl font-semibold text-gray-900 mb-4 mt-8">
                C. Updates to This Privacy Notice
              </h3>
              <div className="text-gray-700 space-y-4">
                <p>
                  We may occasionally update this notice. If we make significant changes, we will
                  notify users in advance through the Olakzrides apps or other means such as email.
                  We encourage users to periodically review this notice for the latest information
                  on our privacy practices.
                </p>
                <p>
                  Use of our services after an update constitutes consent to the updated notice to
                  the extent permitted by law.
                </p>
              </div>
            </section>

            {/* Contact Us */}
            <section id="contact" className="mb-12 scroll-mt-24">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 font-Nunito">Contact Us</h2>
              <div className="bg-gradient-to-br from-[#001B3B] to-[#003875] rounded-lg p-8 text-white">
                <p className="text-lg mb-4">
                  If you have questions about this Privacy Policy, please contact:
                </p>
                <div className="space-y-3">
                  <p>
                    <strong>Company:</strong> Olakz Rides
                  </p>
                  <p>
                    <strong>Email:</strong>{" "}
                    <a
                      href="mailto:contacts@OlakzRides.com"
                      className="text-[#FFD60A] hover:underline"
                    >
                      contacts@OlakzRides.com
                    </a>
                  </p>
                  <p>
                    <strong>Website:</strong>{" "}
                    <a
                      href="https://olakz-active-website-8625.vercel.app"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#FFD60A] hover:underline"
                    >
                      https://olakz-active-website-8625.vercel.app
                    </a>
                  </p>
                  <p>
                    <strong>Privacy Policy URL:</strong>{" "}
                    <a
                      href="https://olakz-active-website-8625.vercel.app/privacy-policy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#FFD60A] hover:underline"
                    >
                      https://olakz-active-website-8625.vercel.app/privacy-policy
                    </a>
                  </p>
                </div>
                <p className="mt-6 text-sm text-gray-300">
                  © 2026 Olakz Rides. All rights reserved.
                </p>
              </div>
            </section>
          </div>
        </div>
      </ResponsiveWrapper>

      {/* Download App Section */}
      <ResponsiveWrapper className="py-12">
        <DownloadApp />
      </ResponsiveWrapper>
    </MainContainer>
  );
}
