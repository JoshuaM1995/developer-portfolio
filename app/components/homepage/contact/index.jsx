"use client";

// @flow strict
import { personalData } from "@/utils/data/personal-data";
import Link from "next/link";
import { BiLogoLinkedin } from "react-icons/bi";
import { CiLocationOn } from "react-icons/ci";
import { IoLogoGithub, IoMdCall } from "react-icons/io";
import { MdAlternateEmail } from "react-icons/md";
import ContactForm from "./contact-form";
import { BiLogoUpwork } from "react-icons/bi";
import {
  FadeInUp,
  StaggerContainer,
  ScaleIn,
  fadeInUp,
  scaleIn,
} from "../../helper/animation-wrapper";
import ClientMotion from "../../helper/client-motion";
import useReducedMotion from "../../helper/use-reduced-motion";

function ContactSection() {
  const { prefersReducedMotion } = useReducedMotion();

  return (
    <div id="contact" className="my-12 lg:my-16 relative mt-24 text-white">
      <div className="hidden lg:flex flex-col items-center absolute top-24 -right-8">
        <span className="bg-[#1a1443] w-fit text-white rotate-90 p-2 px-5 text-xl rounded-md">
          CONTACT
        </span>
        <span className="h-36 w-[2px] bg-[#1a1443]"></span>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
        <FadeInUp>
          <ContactForm />
        </FadeInUp>
        <div className="lg:w-3/4 ">
          <StaggerContainer className="flex flex-col gap-5 lg:gap-9">
            <ClientMotion
              as="a"
              variants={fadeInUp}
              href={`mailto:${personalData.email}?subject=Contact (Portfolio)`}
              className="text-sm md:text-xl flex items-center gap-3 group"
              aria-label={`Send email to ${personalData.email}`}
            >
              <MdAlternateEmail
                className={`bg-[#8b98a5] p-2 rounded-full text-gray-800 cursor-pointer ${
                  prefersReducedMotion
                    ? ""
                    : "group-hover:bg-[#16f2b3] group-hover:scale-110 transition-all duration-300"
                }`}
                size={36}
                aria-hidden="true"
              />
              <span
                className={
                  prefersReducedMotion
                    ? ""
                    : "group-hover:text-[#16f2b3] transition-all duration-300"
                }
              >
                {personalData.email}
              </span>
            </ClientMotion>
            <ClientMotion
              as="a"
              variants={fadeInUp}
              href={`tel:${personalData.phone}`}
              className="text-sm md:text-xl flex items-center gap-3 group"
              aria-label={`Call ${personalData.phone}`}
            >
              <IoMdCall
                className={`bg-[#8b98a5] p-2 rounded-full text-gray-800 cursor-pointer ${
                  prefersReducedMotion
                    ? ""
                    : "group-hover:bg-[#16f2b3] group-hover:scale-110 transition-all duration-300"
                }`}
                size={36}
                aria-hidden="true"
              />
              <span
                className={
                  prefersReducedMotion
                    ? ""
                    : "group-hover:text-[#16f2b3] transition-all duration-300"
                }
              >
                {personalData.phone}
              </span>
            </ClientMotion>
            <ClientMotion
              as="a"
              variants={fadeInUp}
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                personalData.address
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm md:text-xl flex items-center gap-3 group"
              aria-label={`View location on Google Maps: ${personalData.address}`}
            >
              <CiLocationOn
                className={`bg-[#8b98a5] p-2 rounded-full text-gray-800 cursor-pointer ${
                  prefersReducedMotion
                    ? ""
                    : "group-hover:bg-[#16f2b3] group-hover:scale-110 transition-all duration-300"
                }`}
                size={36}
                aria-hidden="true"
              />
              <span
                className={
                  prefersReducedMotion
                    ? ""
                    : "group-hover:text-[#16f2b3] transition-all duration-300"
                }
              >
                {personalData.address}
              </span>
            </ClientMotion>
          </StaggerContainer>
          <StaggerContainer
            className="mt-8 lg:mt-16 flex items-center gap-5 lg:gap-10"
            speed="fast"
          >
            <ClientMotion variants={scaleIn}>
              <Link
                target="_blank"
                href={personalData.github}
                aria-label="Visit Joshua McNabb's GitHub profile"
              >
                <IoLogoGithub
                  className={`bg-[#8b98a5] p-3 rounded-full text-gray-800 cursor-pointer ${
                    prefersReducedMotion
                      ? ""
                      : "hover:bg-[#16f2b3] hover:scale-110 transition-all duration-300"
                  }`}
                  size={48}
                  aria-hidden="true"
                />
              </Link>
            </ClientMotion>
            <ClientMotion variants={scaleIn}>
              <Link
                target="_blank"
                href={personalData.linkedIn}
                aria-label="Visit Joshua McNabb's LinkedIn profile"
              >
                <BiLogoLinkedin
                  className={`bg-[#8b98a5] p-3 rounded-full text-gray-800 cursor-pointer ${
                    prefersReducedMotion
                      ? ""
                      : "hover:bg-[#16f2b3] hover:scale-110 transition-all duration-300"
                  }`}
                  size={48}
                  aria-hidden="true"
                />
              </Link>
            </ClientMotion>
            <ClientMotion variants={scaleIn}>
              <Link
                target="_blank"
                href={personalData.upwork}
                aria-label="Visit Joshua McNabb's Upwork profile"
              >
                <BiLogoUpwork
                  className={`bg-[#8b98a5] p-3 rounded-full text-gray-800 cursor-pointer ${
                    prefersReducedMotion
                      ? ""
                      : "hover:bg-[#16f2b3] hover:scale-110 transition-all duration-300"
                  }`}
                  size={48}
                  aria-hidden="true"
                />
              </Link>
            </ClientMotion>
          </StaggerContainer>
        </div>
      </div>
    </div>
  );
}

export default ContactSection;
