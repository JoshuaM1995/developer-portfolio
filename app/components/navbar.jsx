"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

function Navbar() {
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      const navbarHeight = 76;
      const offsetPosition = targetElement.offsetTop - navbarHeight - 20;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  const handleLogoClick = (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      {isSticky && <div className="h-[76px]" />}
      <nav
        className={`transition-all duration-300 z-[100] ${
          isSticky
            ? "fixed top-0 left-0 right-0 bg-[#0d1224]/95 backdrop-blur-md shadow-lg animate-slide-down"
            : "bg-transparent"
        }`}
      >
        <div
          className={`flex items-center justify-between py-5 ${
            isSticky
              ? "mx-auto px-6 sm:px-12 lg:max-w-[70rem] xl:max-w-[76rem] 2xl:max-w-[92rem]"
              : ""
          }`}
        >
          <div className="flex flex-shrink-0 items-center">
            <Link
              href="/"
              className=" text-[#16f2b3] text-3xl font-bold cursor-pointer"
              onClick={handleLogoClick}
            >
              Joshua McNabb
            </Link>
          </div>

          <ul
            className="mt-4 flex h-screen max-h-0 w-full flex-col items-start text-sm opacity-0 md:mt-0 md:h-auto md:max-h-screen md:w-auto md:flex-row md:space-x-1 md:border-0 md:opacity-100"
            id="navbar-default"
          >
            <li>
              <a
                className="block px-4 py-2 no-underline outline-none hover:no-underline cursor-pointer"
                href="#about"
                onClick={(e) => handleNavClick(e, "about")}
              >
                <div className="text-sm text-white transition-colors duration-300 hover:text-pink-600">
                  ABOUT
                </div>
              </a>
            </li>
            <li>
              <a
                className="block px-4 py-2 no-underline outline-none hover:no-underline cursor-pointer"
                href="#experience"
                onClick={(e) => handleNavClick(e, "experience")}
              >
                <div className="text-sm text-white transition-colors duration-300 hover:text-pink-600">
                  EXPERIENCE
                </div>
              </a>
            </li>
            <li>
              <a
                className="block px-4 py-2 no-underline outline-none hover:no-underline cursor-pointer"
                href="#skills"
                onClick={(e) => handleNavClick(e, "skills")}
              >
                <div className="text-sm text-white transition-colors duration-300 hover:text-pink-600">
                  SKILLS
                </div>
              </a>
            </li>
            <li>
              <a
                className="block px-4 py-2 no-underline outline-none hover:no-underline cursor-pointer"
                href="#projects"
                onClick={(e) => handleNavClick(e, "projects")}
              >
                <div className="text-sm text-white transition-colors duration-300 hover:text-pink-600">
                  PROJECTS
                </div>
              </a>
            </li>
            <li>
              <a
                className="block px-4 py-2 no-underline outline-none hover:no-underline cursor-pointer"
                href="#education"
                onClick={(e) => handleNavClick(e, "education")}
              >
                <div className="text-sm text-white transition-colors duration-300 hover:text-pink-600">
                  EDUCATION
                </div>
              </a>
            </li>
            {/* <li>
            <Link
              className="block px-4 py-2 no-underline outline-none hover:no-underline"
              href="/blog"
            >
              <div className="text-sm text-white transition-colors duration-300 hover:text-pink-600">
                BLOGS
              </div>
            </Link>
          </li> */}
          </ul>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
