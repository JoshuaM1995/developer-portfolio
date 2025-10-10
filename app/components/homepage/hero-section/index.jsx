"use client";

// @flow strict

import { personalData } from "@/utils/data/personal-data";
import Image from "next/image";
import Link from "next/link";
import { BsGithub, BsLinkedin } from "react-icons/bs";
import { FaSquareUpwork } from "react-icons/fa6";
import { MdDownload } from "react-icons/md";
import { RiContactsFill } from "react-icons/ri";
import {
  FadeInUpOnLoad,
  FadeInRightOnLoad,
} from "../../helper/animation-wrapper";
import useReducedMotion from "../../helper/use-reduced-motion";

function HeroSection() {
  const { prefersReducedMotion } = useReducedMotion();

  return (
    <section
      id="hero"
      className="relative flex flex-col items-center justify-between py-4 lg:py-12"
    >
      <Image
        src="/hero.svg"
        alt="Joshua McNabb - Senior Full-Stack Developer Portfolio Hero Section"
        width={1572}
        height={795}
        className="absolute -top-[98px] -z-10"
        fetchPriority="high"
        loading="eager"
      />

      <div className="grid grid-cols-1 items-start lg:grid-cols-2 lg:gap-12 gap-y-8">
        <div className="order-2 lg:order-1 flex flex-col items-start justify-center p-2 pb-20 md:pb-10 lg:pt-10">
          <FadeInUpOnLoad>
            <h1 className="text-3xl font-bold leading-10 text-white md:font-extrabold lg:text-[2.6rem] lg:leading-[3.5rem]">
              Hello, <br />I am{" "}
              <span className=" text-pink-500">{personalData.name}</span>
              {"."}
              <br />
              {` I'm a Full-Stack `}
              <span className=" text-[#16f2b3]">
                {personalData.designation}
              </span>
              .
            </h1>
          </FadeInUpOnLoad>

          <FadeInUpOnLoad delay={0.2}>
            <div className="my-12 flex items-center gap-5">
              <Link
                href={personalData.github}
                target="_blank"
                className={`text-pink-500 ${
                  prefersReducedMotion
                    ? ""
                    : "transition-all hover:scale-125 duration-300"
                }`}
                aria-label="Visit Joshua McNabb's GitHub profile"
              >
                <BsGithub size={30} aria-hidden="true" />
              </Link>
              <Link
                href={personalData.linkedIn}
                target="_blank"
                className={`text-pink-500 ${
                  prefersReducedMotion
                    ? ""
                    : "transition-all hover:scale-125 duration-300"
                }`}
                aria-label="Visit Joshua McNabb's LinkedIn profile"
              >
                <BsLinkedin size={30} aria-hidden="true" />
              </Link>
              <Link
                href={personalData.upwork}
                target="_blank"
                className={`text-pink-500 ${
                  prefersReducedMotion
                    ? ""
                    : "transition-all hover:scale-125 duration-300"
                }`}
                aria-label="Visit Joshua McNabb's Upwork profile"
              >
                <FaSquareUpwork size={30} aria-hidden="true" />
              </Link>
            </div>
          </FadeInUpOnLoad>

          <FadeInUpOnLoad delay={0.4}>
            <div className="flex items-center gap-3">
              <Link
                href="#contact"
                className={`bg-gradient-to-r to-pink-500 from-violet-600 p-[1px] rounded-full ${
                  prefersReducedMotion
                    ? ""
                    : "transition-all duration-300 hover:from-pink-500 hover:to-violet-600"
                }`}
              >
                <button
                  className={`px-3 text-xs md:px-8 py-3 md:py-4 bg-[#0d1224] rounded-full border-none text-center md:text-sm font-medium uppercase tracking-wider text-[#ffff] no-underline md:font-semibold flex items-center gap-1 ${
                    prefersReducedMotion
                      ? ""
                      : "transition-all duration-200 ease-out hover:gap-3"
                  }`}
                >
                  <span>Contact me</span>
                  <RiContactsFill size={16} aria-hidden="true" />
                </button>
              </Link>

              <a
                className={`flex items-center gap-1 rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-3 md:px-8 py-3 md:py-4 text-center text-xs md:text-sm font-medium uppercase tracking-wider text-white no-underline md:font-semibold ${
                  prefersReducedMotion
                    ? ""
                    : "transition-all duration-200 ease-out hover:gap-3 hover:text-white hover:no-underline"
                }`}
                role="button"
                href={personalData.resume}
                download
                aria-label="Download Joshua McNabb's resume"
              >
                <span>Get Resume</span>
                <MdDownload size={16} aria-hidden="true" />
              </a>
            </div>
          </FadeInUpOnLoad>
        </div>
        <FadeInRightOnLoad>
          <div className="order-1 lg:order-2 from-[#0d1224] border-[#1b2c68a0] relative rounded-lg border bg-gradient-to-r to-[#0a0d37]">
            <div className="flex flex-row">
              <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-pink-500 to-violet-600"></div>
              <div className="h-[1px] w-full bg-gradient-to-r from-violet-600 to-transparent"></div>
            </div>
            <div className="px-4 lg:px-8 py-5">
              <div className="flex flex-row space-x-2">
                <div className="h-3 w-3 rounded-full bg-red-400"></div>
                <div className="h-3 w-3 rounded-full bg-orange-400"></div>
                <div className="h-3 w-3 rounded-full bg-green-200"></div>
              </div>
            </div>
            <div className="overflow-hidden border-t-[2px] border-indigo-900 px-4 lg:px-8 py-4 lg:py-8">
              <code className="font-mono text-xs md:text-sm lg:text-base">
                <div className="blink">
                  <span className="mr-2 text-pink-500">const</span>
                  <span className="mr-2 text-white">coder</span>
                  <span className="mr-2 text-pink-500">=</span>
                  <span className="text-gray-400">{"{"}</span>
                </div>
                <div>
                  <span className="ml-4 lg:ml-8 mr-2 text-white">name:</span>
                  <span className="text-gray-400">{`'`}</span>
                  <span className="text-amber-300">Joshua McNabb</span>
                  <span className="text-gray-400">{`',`}</span>
                </div>
                <div className="ml-4 lg:ml-8 mr-2">
                  <span className=" text-white">skills: </span>
                  <span className="text-gray-400">{`['`}</span>
                  <span className="text-amber-300">React</span>
                  <span className="text-gray-400">{"', '"}</span>
                  <span className="text-amber-300">NextJS</span>
                  <span className="text-gray-400">{"', '"}</span>
                  <span className="text-amber-300">Express</span>
                  <span className="text-gray-400">{"', '"}</span>
                  <span className="text-amber-300">NestJS</span>
                  <span className="text-gray-400">{"', '"}</span>
                  <span className="text-amber-300">PostgreSQL</span>
                  <span className="text-gray-400">{"', '"}</span>
                  <span className="text-amber-300">Docker</span>
                  <span className="text-gray-400">{"'],"}</span>
                </div>
                <div>
                  <span className="ml-4 lg:ml-8 mr-2 text-white">
                    hardWorker:
                  </span>
                  <span className="text-orange-400">true</span>
                  <span className="text-gray-400">,</span>
                </div>
                <div>
                  <span className="ml-4 lg:ml-8 mr-2 text-white">
                    quickLearner:
                  </span>
                  <span className="text-orange-400">true</span>
                  <span className="text-gray-400">,</span>
                </div>
                <div>
                  <span className="ml-4 lg:ml-8 mr-2 text-white">
                    problemSolver:
                  </span>
                  <span className="text-orange-400">true</span>
                  <span className="text-gray-400">,</span>
                </div>
                <div>
                  <span className="ml-4 lg:ml-8 mr-2 text-green-400">
                    hireable:
                  </span>
                  <span className="text-orange-400">function</span>
                  <span className="text-gray-400">{"() {"}</span>
                </div>
                <div>
                  <span className="ml-8 lg:ml-16 mr-2 text-orange-400">
                    return
                  </span>
                  <span className="text-gray-400">{`(`}</span>
                </div>
                <div>
                  <span className="ml-12 lg:ml-24 text-cyan-400">this.</span>
                  <span className="mr-2 text-white">hardWorker</span>
                  <span className="text-amber-300">&amp;&amp;</span>
                </div>
                <div>
                  <span className="ml-12 lg:ml-24 text-cyan-400">this.</span>
                  <span className="mr-2 text-white">problemSolver</span>
                  <span className="text-amber-300">&amp;&amp;</span>
                </div>
                <div>
                  <span className="ml-12 lg:ml-24 text-cyan-400">this.</span>
                  <span className="mr-2 text-white">skills.length</span>
                  <span className="mr-2 text-amber-300">&gt;=</span>
                  <span className="text-orange-400">5</span>
                </div>
                <div>
                  <span className="ml-8 lg:ml-16 mr-2 text-gray-400">{`);`}</span>
                </div>
                <div>
                  <span className="ml-4 lg:ml-8 text-gray-400">{`};`}</span>
                </div>
                <div>
                  <span className="text-gray-400">{`};`}</span>
                </div>
              </code>
            </div>
          </div>
        </FadeInRightOnLoad>
      </div>
    </section>
  );
}

export default HeroSection;
