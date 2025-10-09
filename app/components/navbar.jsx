"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";
import { FadeInDownOnLoad } from "./helper/animation-wrapper";
import useReducedMotion from "./helper/use-reduced-motion";

function Navbar() {
  const [isSticky, setIsSticky] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const mobileMenuRef = useRef(null);
  const { prefersReducedMotion } = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 50);

      // Check which section is currently in view
      const sections = [
        "hero",
        "about",
        "experience",
        "skills",
        "projects",
        "education",
      ];
      const scrollPosition = window.scrollY + 100; // Offset for navbar height

      // Check if we're in the hero section
      const heroSection = document.getElementById("hero");
      if (heroSection) {
        const heroBottom = heroSection.offsetTop + heroSection.offsetHeight;
        if (scrollPosition < heroBottom) {
          setActiveSection("");
          return;
        }
      }

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);

    // Check initial section on load
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Block body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      // Prevent scrolling without shifting the page
      document.body.style.overflow = "hidden";
      document.body.style.height = "100vh";
    } else {
      // Restore scrolling
      document.body.style.overflow = "";
      document.body.style.height = "";
    }

    // Cleanup on unmount
    return () => {
      document.body.style.overflow = "";
      document.body.style.height = "";
    };
  }, [isMobileMenuOpen]);

  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      const navbarHeight = 76;
      const offsetPosition = targetElement.offsetTop - navbarHeight - 20;

      window.scrollTo({
        top: offsetPosition,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });

      // Close mobile menu after navigation
      setIsMobileMenuOpen(false);
    }
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleLogoClick = (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <>
      <div className="h-[76px]" />
      <nav
        className={`transition-all duration-300 z-[65] fixed top-0 left-0 right-0 ${
          isSticky
            ? "bg-[#0d1224]/95 backdrop-blur-md shadow-lg"
            : "bg-transparent"
        }`}
      >
        <FadeInDownOnLoad>
          <div
            className={`flex items-center justify-between py-5 px-6 sm:px-12 mx-auto lg:max-w-[70rem] xl:max-w-[76rem] 2xl:max-w-[92rem]`}
          >
            <div className="flex flex-shrink-0 items-center">
              <Link
                href="/"
                className="hidden lg:block text-[#16f2b3] text-3xl font-bold cursor-pointer"
                onClick={handleLogoClick}
              >
                Joshua McNabb
              </Link>
            </div>

            {/* Desktop Navigation */}
            <ul className="hidden lg:flex lg:space-x-1">
              <li>
                <a
                  className="block px-4 py-2 no-underline outline-none hover:no-underline cursor-pointer"
                  href="#hero"
                  onClick={(e) => handleNavClick(e, "hero")}
                >
                  <div
                    className={`text-sm transition-colors duration-300 hover:text-pink-600 ${
                      activeSection === "" ? "text-pink-600" : "text-white"
                    }`}
                  >
                    HOME
                  </div>
                </a>
              </li>
              <li>
                <a
                  className="block px-4 py-2 no-underline outline-none hover:no-underline cursor-pointer"
                  href="#about"
                  onClick={(e) => handleNavClick(e, "about")}
                >
                  <div
                    className={`text-sm transition-colors duration-300 hover:text-pink-600 ${
                      activeSection === "about" ? "text-pink-600" : "text-white"
                    }`}
                  >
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
                  <div
                    className={`text-sm transition-colors duration-300 hover:text-pink-600 ${
                      activeSection === "experience"
                        ? "text-pink-600"
                        : "text-white"
                    }`}
                  >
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
                  <div
                    className={`text-sm transition-colors duration-300 hover:text-pink-600 ${
                      activeSection === "skills"
                        ? "text-pink-600"
                        : "text-white"
                    }`}
                  >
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
                  <div
                    className={`text-sm transition-colors duration-300 hover:text-pink-600 ${
                      activeSection === "projects"
                        ? "text-pink-600"
                        : "text-white"
                    }`}
                  >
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
                  <div
                    className={`text-sm transition-colors duration-300 hover:text-pink-600 ${
                      activeSection === "education"
                        ? "text-pink-600"
                        : "text-white"
                    }`}
                  >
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

            {/* Mobile Hamburger Button */}
            <button
              className="lg:hidden text-white hover:text-pink-600 transition-colors duration-300 focus:outline-none p-2 z-[110] relative"
              onClick={toggleMobileMenu}
              aria-label="Toggle mobile menu"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
            >
              {isMobileMenuOpen ? (
                <HiX className="h-6 w-6" />
              ) : (
                <HiMenu className="h-6 w-6" />
              )}
            </button>
          </div>
        </FadeInDownOnLoad>
      </nav>

      {/* Full-Screen Mobile Menu - Outside navbar to avoid transparency issues */}
      <div
        id="mobile-menu"
        ref={mobileMenuRef}
        className={`lg:hidden fixed inset-0 bg-[#0d1224] transform transition-transform duration-500 ease-in-out z-[100] ${
          isMobileMenuOpen ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Mobile Menu Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-700/30">
            <h2 className="text-[#16f2b3] text-2xl font-bold">Menu</h2>
            <button
              className="text-white hover:text-pink-600 transition-colors duration-300 focus:outline-none p-2"
              onClick={toggleMobileMenu}
              aria-label="Close mobile menu"
            >
              <HiX className="h-8 w-8" aria-hidden="true" />
            </button>
          </div>

          {/* Mobile Menu Items */}
          <div className="flex-1 flex items-center justify-center">
            <ul className="space-y-4 text-center">
              <li
                className={`transform transition-all duration-700 ease-out ${
                  isMobileMenuOpen
                    ? "translate-y-0 opacity-100 scale-100"
                    : "translate-y-8 opacity-0 scale-95"
                }`}
                style={{
                  transitionDelay: isMobileMenuOpen ? "100ms" : "0ms",
                }}
              >
                <a
                  className="block px-6 py-3 no-underline outline-none hover:no-underline cursor-pointer transition-all duration-300 hover:scale-105"
                  href="#hero"
                  onClick={(e) => handleNavClick(e, "hero")}
                >
                  <div
                    className={`text-2xl font-semibold transition-colors duration-300 hover:text-pink-600 ${
                      activeSection === "" ? "text-pink-600" : "text-white"
                    }`}
                  >
                    HOME
                  </div>
                </a>
              </li>
              <li
                className={`transform transition-all duration-700 ease-out ${
                  isMobileMenuOpen
                    ? "translate-y-0 opacity-100 scale-100"
                    : "translate-y-8 opacity-0 scale-95"
                }`}
                style={{
                  transitionDelay: isMobileMenuOpen ? "200ms" : "0ms",
                }}
              >
                <a
                  className="block px-6 py-3 no-underline outline-none hover:no-underline cursor-pointer transition-all duration-300 hover:scale-105"
                  href="#about"
                  onClick={(e) => handleNavClick(e, "about")}
                >
                  <div
                    className={`text-2xl font-semibold transition-colors duration-300 hover:text-pink-600 ${
                      activeSection === "about" ? "text-pink-600" : "text-white"
                    }`}
                  >
                    ABOUT
                  </div>
                </a>
              </li>
              <li
                className={`transform transition-all duration-700 ease-out ${
                  isMobileMenuOpen
                    ? "translate-y-0 opacity-100 scale-100"
                    : "translate-y-8 opacity-0 scale-95"
                }`}
                style={{
                  transitionDelay: isMobileMenuOpen ? "300ms" : "0ms",
                }}
              >
                <a
                  className="block px-6 py-3 no-underline outline-none hover:no-underline cursor-pointer transition-all duration-300 hover:scale-105"
                  href="#experience"
                  onClick={(e) => handleNavClick(e, "experience")}
                >
                  <div
                    className={`text-2xl font-semibold transition-colors duration-300 hover:text-pink-600 ${
                      activeSection === "experience"
                        ? "text-pink-600"
                        : "text-white"
                    }`}
                  >
                    EXPERIENCE
                  </div>
                </a>
              </li>
              <li
                className={`transform transition-all duration-700 ease-out ${
                  isMobileMenuOpen
                    ? "translate-y-0 opacity-100 scale-100"
                    : "translate-y-8 opacity-0 scale-95"
                }`}
                style={{
                  transitionDelay: isMobileMenuOpen ? "400ms" : "0ms",
                }}
              >
                <a
                  className="block px-6 py-3 no-underline outline-none hover:no-underline cursor-pointer transition-all duration-300 hover:scale-105"
                  href="#skills"
                  onClick={(e) => handleNavClick(e, "skills")}
                >
                  <div
                    className={`text-2xl font-semibold transition-colors duration-300 hover:text-pink-600 ${
                      activeSection === "skills"
                        ? "text-pink-600"
                        : "text-white"
                    }`}
                  >
                    SKILLS
                  </div>
                </a>
              </li>
              <li
                className={`transform transition-all duration-700 ease-out ${
                  isMobileMenuOpen
                    ? "translate-y-0 opacity-100 scale-100"
                    : "translate-y-8 opacity-0 scale-95"
                }`}
                style={{
                  transitionDelay: isMobileMenuOpen ? "500ms" : "0ms",
                }}
              >
                <a
                  className="block px-6 py-3 no-underline outline-none hover:no-underline cursor-pointer transition-all duration-300 hover:scale-105"
                  href="#projects"
                  onClick={(e) => handleNavClick(e, "projects")}
                >
                  <div
                    className={`text-2xl font-semibold transition-colors duration-300 hover:text-pink-600 ${
                      activeSection === "projects"
                        ? "text-pink-600"
                        : "text-white"
                    }`}
                  >
                    PROJECTS
                  </div>
                </a>
              </li>
              <li
                className={`transform transition-all duration-700 ease-out ${
                  isMobileMenuOpen
                    ? "translate-y-0 opacity-100 scale-100"
                    : "translate-y-8 opacity-0 scale-95"
                }`}
                style={{
                  transitionDelay: isMobileMenuOpen ? "600ms" : "0ms",
                }}
              >
                <a
                  className="block px-6 py-3 no-underline outline-none hover:no-underline cursor-pointer transition-all duration-300 hover:scale-105"
                  href="#education"
                  onClick={(e) => handleNavClick(e, "education")}
                >
                  <div
                    className={`text-2xl font-semibold transition-colors duration-300 hover:text-pink-600 ${
                      activeSection === "education"
                        ? "text-pink-600"
                        : "text-white"
                    }`}
                  >
                    EDUCATION
                  </div>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}

export default Navbar;
