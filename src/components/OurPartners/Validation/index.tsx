"use client";

import React, { useState } from "react";
import Image from "next/image";

import Text from "@/ui/Text";
import Button from "@/ui/Button";

import testlabs from "@/public/images/partners/testlabs.svg";
import northsky from "@/public/images/partners/northsky.svg";
import occamDesign from "@/public/images/partners/occam-design.png";
import yellowDoubleRing from "@/public/images/partners/single-yellow-double-ring.svg";
import blueYellowRing from "@/public/images/partners/single-yellow-blue-ring.svg";

// Hidden for now at client request (Dec 2026). Set to true to show again.
const SHOW_TESTLABS = false;
const SHOW_NORTHSKY = false;

const Validation = () => {
  const [showContent, setShowContent] = useState(false);
  const [showNorthsky, setShowNorthsky] = useState(false);
  const [showOccam, setShowOccam] = useState(false);

  return (
    <div className="w-full max-w-[1237px] mx-auto px-5">
      <Text as="h2" className="mb-[57px] md:mb-[85px] text-center">
        Validation & <span className="text-brand-yellow"> Design Partners </span>
      </Text>

      {SHOW_TESTLABS && (<>
      {/* test labs */}
      <div className="relative w-full bg-[#14205A] rounded-[24px] mb-[108px] md:mb-[146px]  px-4">
        {/* Yellow Rings BG */}
        <Image
          src={yellowDoubleRing}
          alt="Rings Background"
          className="
          mb-[49px] md:mb-[0]
           pointer-events-none object-contain
           mx-auto max-w-[60px] pt-[20px]            /* mobile: center */
           md:absolute md:left-[29px] md:top-[20px] md:max-w-[75.96px]  /* desktop: positioned */
          "
        />

        <div className="w-full md:max-w-[987px] mx-auto flex justify-center md:justify-between items-center min-h-[260px] z-10">
          <div className="flex gap-[49px] items-center py-[30px] md:flex-row flex-col z-10">
            <Image
              src={testlabs}
              alt="eee"
              className="max-w-[213px] md:max-w-[240px]"
            />
            <Text className="max-w-[213px] md:max-w-full text-[18px] md:text-[22px] md:leading-[28px] font-semibold font-montserrat text-white md:text-left text-center">
              TestLabs UK <br className="md:block hidden" />
              End-to-End Validation & <br className="md:block hidden" />
              Regulatory Testing Partner
            </Text>
          </div>
          <Button
            onclick={() => setShowContent(!showContent)}
            className="w-[190px] h-[50px]  md:flex hidden  pb-[30px] md:pb-0"
          >
            {showContent ? "Read Less" : "Read More"}
          </Button>
        </div>
        {showContent && (
          <>
            <hr className="border-[0.5px] border-brand-yellow mb-[33px] w-full max-w-[987px] mx-auto hidden md:block" />
            <div className="font-dmSans md:text-[18px] text-[16px] font-normal leading-[24px] md:leading-[26px] pb-[51px] text-[#FFFFFF] w-full max-w-[264px] md:max-w-[987px] mx-auto">
              <p>TestLabs UK is a GLP-certified, ISO 17025-accredited medical device laboratory that specializes in delivering complete validation services for international regulatory approvals. With expertise spanning microbiology, materials science, and electrical safety, TestLabs provides the full suite of testing required for FDA 510(k) and CE Mark submissions.</p>
              <p className="mt-[20px] font-semibold">Role in SteriTools:</p>
              <p className="mt-[8px]">TestLabs serves as SteriTools’ end-to-end validation partner, responsible for:</p>
              <ul className="mt-[8px] list-disc pl-[22px] space-y-[8px] marker:text-white">
                <li>Antimicrobial efficacy testing – validating SteriBasinGOTM’s 7-log reduction performance against FDA identified SSI-related pathogens.</li>
                <li>Aerosolization testing – assessing airborne particle dispersion and contamination control in surgical settings.</li>
                <li>Sterilization and disinfection validation – verifying repeatable effectiveness across diverse surgical instruments and use cycles.</li>
                <li>Electronics and safety testing – evaluating electrical safety, EMC, and compliance with IEC standards.</li>
                <li>Material compatibility and durability studies – confirming device integrity under repeated sterilization and real-world use conditions.</li>
              </ul>
              <p className="mt-[20px]">By providing comprehensive, regulatory-grade data packages, TestLabs ensures, SteriTools’ devices are fully validated for FDA and CE submission, de-risking approval and enhancing confidence with both regulators and clinical partners.</p>
            </div>
          </>
        )}
        <div className="">
          <Button
            onclick={() => setShowContent(!showContent)}
            className="w-[190px]  h-[50px] md:hidden flex mx-auto "
          >
            {showContent ? "Read Less" : "Read More"}
          </Button>
        </div>

        {/* BlueYellow Rings BG */}
        <Image
          src={blueYellowRing}
          alt="Rings Background"
          className="
           mt-[50px] md:mt-[0]
          pointer-events-none object-contain
          mx-auto max-w-[60px] pb-[22px]                   /* mobile: centered */
          md:absolute md:left-[38.37px] md:bottom-[22px] md:max-w-[56.56px]  /* desktop: positioned */
          "
        />
      </div>

      </>)}
      {SHOW_NORTHSKY && (<>
      {/* northsky */}
      <div className="relative w-full bg-[#14205A] rounded-[24px] mb-[108px] md:mb-[146px]  px-4">
        {/* Yellow Rings BG */}
        <Image
          src={yellowDoubleRing}
          alt="Rings Background"
          className="
          mb-[75px] md:mb-[0] 
           pointer-events-none object-contain
           mx-auto max-w-[60px] pt-[20px]            /* mobile: center */
           md:absolute md:left-[29px] md:top-[20px] md:max-w-[75.96px]  /* desktop: positioned */
          "
        />

        <div className="w-full md:max-w-[987px] mx-auto flex justify-center md:justify-between items-center min-h-[260px] z-10">
          <div className="flex gap-[49px] items-center py-[30px] md:flex-row flex-col z-10">
            <Image
              src={northsky}
              alt="northsky"
              className="max-w-[213px] md:max-w-[232px]"
            />
            <Text className="text-[18px] max-w-[253px] md:max-w-full md:text-[22px] md:leading-[28px] font-semibold font-montserrat text-white md:text-left text-center">
              NorthSky Design Limited <br className="md:block hidden" />
              Engineering & Manufacturing Partner
            </Text>
          </div>
          <Button
            onclick={() => setShowNorthsky(!showNorthsky)}
            className="w-[190px] h-[50px]  md:flex hidden pb-[30px] md:pb-0"
          >
            {showNorthsky ? "Read Less" : "Read More"}
          </Button>
        </div>

        {showNorthsky && (
          <>
            <hr className="border-[0.5px] border-brand-yellow mb-[33px] w-full max-w-[987px] mx-auto hidden md:block" />
            <div className="font-dmSans md:text-[18px] text-[16px] font-normal leading-[24px] md:leading-[26px] pb-[51px] text-[#FFFFFF] w-full max-w-[264px] md:max-w-[987px] mx-auto">
              <p>NorthSky Design Limited, based in Sheffield, UK, is a healthcare-focused product design and engineering firm with deep expertise in design-for-manufacturing (DFM) and commercialization.</p>
              <p className="mt-[20px] font-semibold">Role in SteriTools:</p>
              <p className="mt-[8px]">NorthSky is SteriTools’ integrated design and engineering partner, overseeing:</p>
              <ul className="mt-[8px] list-disc pl-[22px] space-y-[8px] marker:text-white">
                <li>MVP product engineering – turning SteriBasinGOTM from concept into functional, regulatory-ready prototypes.</li>
                <li>Design for manufacturability (DFM) – ensuring SteriTools products are scalable, cost-efficient, and production-ready from day one.</li>
                <li>Prototype-to-production scaling – managing the handoff from pilot runs to volume manufacturing.</li>
                <li>Supply chain integration – leveraging international manufacturing networks across the UK, Europe, Asia, and North America.</li>
              </ul>
              <p className="mt-[20px]">NorthSky ensures SteriBasinGOTM is clinically effective, ergonomically optimized, and scalable for both defense and civilian markets.</p>
            </div>
          </>
        )}
        <div className="">
          <Button
            onclick={() => setShowNorthsky(!showNorthsky)}
            className="w-[190px]  h-[50px] md:hidden flex mx-auto "
          >
            {showNorthsky ? "Read Less" : "Read More"}
          </Button>
        </div>

        {/* BlueYellow Rings BG */}
        <Image
          src={blueYellowRing}
          alt="Rings Background"
          className="
          mt-[76px] md:mt-[0]
          pointer-events-none object-contain
          mx-auto max-w-[60px] pb-[22px]                   /* mobile: centered */
          md:absolute md:left-[38.37px] md:bottom-[22px] md:max-w-[56.56px]  /* desktop: positioned */
          "
        />
      </div>
      </>)}
      {/* occam design */}
      <div className="relative w-full bg-[#14205A] rounded-[24px] mb-[159px] md:mb-[153px]  px-4">
        {/* Yellow Rings BG */}
        <Image
          src={yellowDoubleRing}
          alt="Rings Background"
          className="
          mb-[49px] md:mb-[0]
           pointer-events-none object-contain
           mx-auto max-w-[60px] pt-[20px]            /* mobile: center */
           md:absolute md:left-[29px] md:top-[20px] md:max-w-[75.96px]  /* desktop: positioned */
          "
        />

        <div className="w-full md:max-w-[987px] mx-auto flex justify-center md:justify-between items-center min-h-[260px] z-10">
          <div className="flex gap-[49px] items-center py-[30px] md:flex-row flex-col z-10">
            <Image
              src={occamDesign}
              alt="Occam Design"
              className="max-w-[213px] md:max-w-[232px] bg-white rounded-[12px] p-3 object-contain"
            />
            <Text className="text-[18px] max-w-[253px] md:max-w-full md:text-[22px] md:leading-[28px] font-semibold font-montserrat text-white md:text-left text-center">
              US based engineering and <br className="md:block hidden" />
              manufacturing partner
            </Text>
          </div>
          <Button
            onclick={() => setShowOccam(!showOccam)}
            className="w-[190px] h-[50px]  md:flex hidden pb-[30px] md:pb-0"
          >
            {showOccam ? "Read Less" : "Read More"}
          </Button>
        </div>

        {showOccam && (
          <>
            <hr className="border-[0.5px] border-brand-yellow mb-[33px] w-full max-w-[987px] mx-auto hidden md:block" />
            <div className="font-dmSans md:text-[18px] text-[16px] font-normal leading-[24px] md:leading-[26px] pb-[51px] text-[#FFFFFF] w-full max-w-[264px] md:max-w-[987px] mx-auto">
              <p>Occam Design, based in Louisville, Kentucky, is an ISO 13485:2016-certified medical device design, engineering, and cGMP contract manufacturing firm. It has more than 15 years of experience taking Class I–III devices from concept through regulatory approval and production.</p>
              <p className="mt-[20px] font-semibold">Role in SteriBasin:</p>
              <p className="mt-[8px]">Occam Design is SteriBasin&apos;s engineering and manufacturing partner, overseeing:</p>
              <ul className="mt-[8px] list-disc pl-[22px] space-y-[8px] marker:text-white">
                <li>Prototype engineering – turning SteriBasin from concept into functional prototypes, including the electromechanical base unit, the ultrasonic basin, and the disposable fluid-path cartridge.</li>
                <li>Design for manufacturability (DFM) – refining the design so SteriBasin is scalable, cost-efficient, and ready for production.</li>
                <li>Regulatory and quality support – working under its ISO 13485 quality system, with design controls and documentation that support the FDA submission path.</li>
                <li>Prototype-to-production manufacturing – carrying SteriBasin from pilot builds into ongoing manufacturing at its Louisville facilities, which include Class 7 cleanrooms and an in-house machine shop and injection molding.</li>
              </ul>
              <p className="mt-[20px]">Occam Design ensures SteriBasin moves seamlessly from prototype to a manufacturable, regulatory-ready product.</p>
            </div>
          </>
        )}
        <div className="">
          <Button
            onclick={() => setShowOccam(!showOccam)}
            className="w-[190px]  h-[50px] md:hidden flex mx-auto "
          >
            {showOccam ? "Read Less" : "Read More"}
          </Button>
        </div>

        {/* BlueYellow Rings BG */}
        <Image
          src={blueYellowRing}
          alt="Rings Background"
          className="
          mt-[50px] md:mt-[0]
          pointer-events-none object-contain
          mx-auto max-w-[60px] pb-[22px]                   /* mobile: centered */
          md:absolute md:left-[38.37px] md:bottom-[22px] md:max-w-[56.56px]  /* desktop: positioned */
          "
        />
      </div>
    </div>
  );
};

export default Validation;
