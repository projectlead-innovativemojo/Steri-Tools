"use client";

import React, { useState } from "react";
import Image, { StaticImageData } from "next/image";

import Text from "@/ui/Text";
import Button from "@/ui/Button";

import eee from "@/public/images/partners/eee.svg";
import peterVonDyck from "@/public/images/partners/peter-von-dyck.jpg";
import occamDesign from "@/public/images/partners/occam-design.png";
import yellowDoubleRing from "@/public/images/partners/single-yellow-double-ring.svg";
import blueYellowRing from "@/public/images/partners/single-yellow-blue-ring.svg";

type Partner = {
  key: string;
  image: StaticImageData;
  alt: string;
  imageClassName: string;
  title: React.ReactNode;
  content?: React.ReactNode;
};

const partners: Partner[] = [
  {
    key: "peter-von-dyck",
    image: peterVonDyck,
    alt: "Peter M. Von Dyck",
    imageClassName:
      "w-[120px] h-[120px] md:w-[160px] md:h-[160px] rounded-full object-cover",
    title: (
      <>
        Peter M. Von Dyck <br className="md:block hidden" />
        Serial MedTech CEO & Founder
      </>
    ),
    content: (
      <>
        Serial MedTech CEO and Founder with over 20 years of experience
        building new medical markets where none existed. An Ernst & Young
        Entrepreneur of the Year winner and inventor with 20+ issued patents,
        Peter created first-of-their-kind infection control technologies for
        ICUs and also pioneered a line of specialty indwelling catheters. He
        has raised more than $20M and brings deep expertise in regulatory
        strategy, commercialization, and taking breakthrough devices from
        concept to market leadership.
      </>
    ),
  },
  {
    key: "eee",
    image: eee,
    alt: "eee",
    imageClassName: "max-w-[100px] md:max-w-[202px]",
    title: (
      <>
        Strategic Ecosystem <br className="md:block hidden" />
        EEE Corporation
      </>
    ),
    content: (
      <>
        SteriTools operates within the advisory and incubation platform of EEE
        Corporation, a McKinsey-like corporate advisory and private equity
        house with offices in London, Washington, D.C., and Los Angeles. EEE
        specializes in the end-to-end acceleration of health technology—from
        concept to commercialization—and has a long-standing history of
        successfully launching medical devices.
      </>
    ),
  },
  {
    key: "occam-design",
    image: occamDesign,
    alt: "Occam Design",
    imageClassName:
      "max-w-[160px] md:max-w-[202px] bg-white rounded-[12px] p-3 object-contain",
    title: (
      <>
        Occam Design <br className="md:block hidden" />
        US based engineering and <br className="md:block hidden" />
        manufacturing partner
      </>
    ),
  },
];

const PartnerCard = ({ partner }: { partner: Partner }) => {
  const [showContent, setShowContent] = useState(false);
  const hasContent = Boolean(partner.content);

  return (
    <div className="relative w-full bg-[#14205A] rounded-[24px] mb-[57px] md:mb-[103px] px-4">
      {/* Yellow Rings BG */}
      <Image
        src={yellowDoubleRing}
        alt="Rings Background"
        className="
          mb-[13px] md:mb-[0]
           pointer-events-none object-contain
           mx-auto max-w-[60px] pt-[20px]            /* mobile: center */
           md:absolute md:left-[29px] md:top-[20px] md:max-w-[75.96px]  /* desktop: positioned */
          "
      />
      <div className="w-full md:max-w-[987px] mx-auto flex justify-center md:justify-between items-center z-10">
        <div className="flex gap-[49px] items-center py-[30px] md:flex-row flex-col z-10">
          <Image
            src={partner.image}
            alt={partner.alt}
            className={partner.imageClassName}
          />
          <Text className="max-w-[213px] md:max-w-full md:pl-7 text-[18px] md:text-[22px] md:leading-[28px] font-semibold font-montserrat text-white md:text-left text-center">
            {partner.title}
          </Text>
        </div>
        {hasContent && (
          <Button
            onclick={() => setShowContent(!showContent)}
            className="w-[190px] h-[50px] md:flex hidden shrink-0"
          >
            {showContent ? "Read Less" : "Read More"}
          </Button>
        )}
      </div>
      {hasContent && showContent && (
        <>
          <hr className="border-[0.5px] border-brand-yellow mb-[33px] w-full max-w-[987px] mx-auto hidden md:block" />
          <Text className="pb-[51px] text-[#FFFFFF] w-full max-w-[264px] md:max-w-[987px] mx-auto ">
            {partner.content}
          </Text>
        </>
      )}
      {hasContent && (
        <div className="">
          <Button
            onclick={() => setShowContent(!showContent)}
            className="w-[190px]  h-[50px] md:hidden flex mx-auto "
          >
            {showContent ? "Read Less" : "Read More"}
          </Button>
        </div>
      )}

      {/* BlueYellow Rings BG */}
      <Image
        src={blueYellowRing}
        alt="Rings Background"
        className="
          mt-[43px] md:mt-[0]
          pointer-events-none object-contain
          mx-auto max-w-[60px] pb-[22px]                   /* mobile: centered */
          md:absolute md:left-[38.37px] md:bottom-[22px] md:max-w-[56.56px]  /* desktop: positioned */
          "
      />
    </div>
  );
};

const MeetPatrtners = () => {
  return (
    <div className="w-full max-w-[1237px] mx-auto px-5">
      <Text as="h2" className="mb-[57px] md:mb-[85px] text-center">
        Meet Our <span className="text-brand-yellow"> Partners </span>
      </Text>
      {partners.map((partner) => (
        <PartnerCard key={partner.key} partner={partner} />
      ))}
    </div>
  );
};

export default MeetPatrtners;
