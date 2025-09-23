"use client";

import { ResponsiveWrapper } from "@/components/atoms/ResponsiveWrapper";
import { MainContainer } from "@/components/template/MainContainer";

interface IData {
  title: string;
  text: string;
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
}
export default function Home() {
  return (
    <MainContainer>
      <ResponsiveWrapper>
        <div className="px-6 py-10 max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold mb-6">Olakzrides Terms and Conditions</h1>

          <ol className="list-decimal pl-5 mb-8 space-y-2">
            <li>Contractual Relationship</li>
            <li>The Services</li>
            <li>Your Use of the Services</li>
            <li>Payment</li>
            <li>Disclaimers; Limitation of Liability; Indemnity</li>
            <li>Governing Law; Arbitration</li>
            <li>Other Provisions</li>
          </ol>

          <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-3">1. Contractual Relationship</h2>
            <p className="mb-4">
              These Terms and Conditions govern the access and use by you, an individual, of the
              OlakzRide hailing services made available by Olakz Ventures. Your access and use of
              the Services constitutes your agreement to be bound by these Terms…
            </p>
            <p className="mb-4">
              The Services are made available on the OlakzRide platform. You acknowledge that
              different terms of use and privacy policies may apply to your use of the OlakzRide
              Platform.
            </p>
            <p className="font-semibold">
              PLEASE READ THESE TERMS CAREFULLY BEFORE USING THE SERVICES.
            </p>
            <p className="mt-4">
              If you do not agree to these Terms, you may not access or use the Services. These
              Terms expressly supersede prior agreements or arrangements with you regarding the
              access or use of the Services…
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-3">2. The Services</h2>
            <p className="mb-4">
              The Services enable you, through OlakzRide Platform, to arrange and schedule a ride
              with independent third party providers of such services…
            </p>
            <h3 className="text-xl font-semibold mt-4">License</h3>
            <p className="mb-4">
              Subject to your compliance with these Terms, OlakzRide grants you a limited,
              non-exclusive, nonsublicensable, revocable, non-transferable license…
            </p>
            <h3 className="text-xl font-semibold mt-4">Restrictions</h3>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                Remove any copyright, trademark or other proprietary notices from any portion of the
                Services;
              </li>
              <li>Reproduce, modify, prepare derivative works…</li>
              <li>Decompile, reverse engineer…</li>
              <li>Link to, mirror or frame any portion of the Services…</li>
            </ul>
          </section>

          {/* …Repeat same pattern for remaining sections … */}

          <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-3">3. Your Use of the Services</h2>
            <p className="mb-4">
              In order to access and use the Services, you must register for and maintain an active
              personal user account…
            </p>
            {/* Add your text here */}
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-3">4. Payment</h2>
            <p className="mb-4">
              You understand that use of the Services may result in charges to you for the services
              or goods you receive from a Third Party Provider…
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-3">
              5. Disclaimers; Limitation of Liability; Indemnity
            </h2>
            <p className="mb-4">
              THE SERVICES ARE PROVIDED “AS IS” AND “AS AVAILABLE.” THE OLAKZRIDE DISCLAIMS ALL
              REPRESENTATIONS AND WARRANTIES…
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-3">6. Governing Law; Arbitration</h2>
            <p className="mb-4">
              This Agreement is governed by and construed in accordance with the laws of the
              jurisdiction in which the relevant OlakzRide entity with whom you have contracted is
              incorporated…
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-3">7. Other Provisions</h2>
            <p className="mb-4">
              OlakzRide may give notice by means of a general notice on the Services, electronic
              mail to your email address in your Account…
            </p>
          </section>
        </div>

        {/* <div className="pt-8 lg:py-20 bg-white    font-lato bg-mainGreen/5 bg-gradient-radial from-mainGreen/10">
          {" "}
          <h1 className=" text-3xl font-semibold">Privacy Policy</h1>
          <p className="mt-8">Last updated on 2/4/2024 at 2:23PM </p>
          <H>1. Introduction</H>
          <P>
            When you use Olakzrides, you trust us with your personal data. We’re committed to
            keeping that trust. That starts with helping you understand our privacy practices. This
            notice describes the personal data (“data”) we collect, how it’s used and shared, and
            your choices regarding this data. We recommend that you read this along with our privacy
            overview, which highlights information about our privacy practices and provides
            summaries of the data we collect and how we use it.
          </P>
          <H>2. Overview</H>
          <P>A. Scope</P>{" "}
          <P>
            <i>
              This notice applies to users of Olakzride apps, websites, and other services globally.
            </i>
          </P>
          <P>
            This notice describes how Olakzrides and its affiliates collect and use data. This
            notice applies to all Olakz Rides users globally, unless they use a service covered by a
            separate privacy notice, such as Olakzrides Freight, , OlakzridesCarshare; (South
            Korea). This notice specifically applies to:
          </P>
          <ul className="pl-8 gap-4 grid my-4">
            <li className=" list-disc">
              Riders: those who request or receive transportation and related services via their
              Olakzrides account.
            </li>
            <li className=" list-disc">
              Drivers: those who provide transportation to Riders individually via their Olakzrides
              account or through partner transportation companies.
            </li>
            <li className=" list-disc">
              Guest users: those without an Olakzrides account who receive ride and delivery
              services ordered by other Olakzrides account owners, including those who receive
              services arranged by customers (collectively, “Enterprise Customers”); or by friends,
              family members or other individual account owners; and gift card recipients.{" "}
            </li>
            <li className=" list-disc">
              Borrowers: those who borrow a vehicle from an Owner through Olakzrides carshare.
            </li>
            <li className=" list-disc">
              Owners: those who make their vehicle(s) available to others through Olakzrides
              Carshare.
            </li>
          </ul>
          <P>All those subject to this notice are referred to as “users” in this notice.</P>
          <P>
            Our privacy practices are subject to applicable laws in the places in which we operate.
            This means that we engage in the practices described in this notice in a particular
            country or region only if permitted under the laws of those places.
          </P>
          <P>In addition, please note the following:</P>
          <ul className="pl-8 gap-4 grid my-4">
            <li className=" list-disc">
              For users in Nigeria: Olakzrides processes the data of users in Nigeria on the grounds
              that it is necessary to fulfill the terms of our agreements with those users or based
              on their consent.
            </li>
          </ul>
          <P>
            Please contact us here with any questions regarding our practices in a particular
            country or region.
          </P>
          <H>2. Data collections and uses</H>
          <P>A. The data we collect</P>
          <P>
            <i>Olakzrides collects data: </i>
          </P>
          <ol className="pl-8 gap-4 grid my-4">
            <li className=" italic">provided by users to Olakzrides</li>
            <li className=" italic">created during use of our services.</li>
            <li className=" italic">from other sources</li>
          </ol>
        </div> */}
      </ResponsiveWrapper>
    </MainContainer>
  );
}

const H = ({ children }: { children: React.ReactNode }) => {
  return <div className="mt-8 font-semibold text-lg text-gray-800">{children}</div>;
};

const P = ({ children }: { children: React.ReactNode }) => {
  return <div className="mt-4  text-md text-gray-600">{children}</div>;
};
