"use client";

import { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa6";
import useReducedMotion from "./use-reduced-motion";

const getButtonClasses = (prefersReducedMotion) => {
  const baseClasses =
    "fixed bottom-8 right-6 z-50 flex items-center justify-center rounded-full bg-gradient-to-r from-pink-500 to-violet-600 min-h-[44px] min-w-[44px] p-3";
  const animationClasses = prefersReducedMotion
    ? ""
    : "hover:text-xl transition-all duration-500 ease-out transform";
  return baseClasses + " " + animationClasses;
};
const SCROLL_THRESHOLD = 50;

const ScrollToTop = () => {
  const { prefersReducedMotion } = useReducedMotion();
  const [btnCls, setBtnCls] = useState(
    getButtonClasses(prefersReducedMotion) +
      " translate-y-4 opacity-0 pointer-events-none"
  );

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > SCROLL_THRESHOLD) {
        setBtnCls(
          getButtonClasses(prefersReducedMotion) +
            " translate-y-0 opacity-100 pointer-events-auto"
        );
      } else {
        setBtnCls(
          getButtonClasses(prefersReducedMotion) +
            " translate-y-4 opacity-0 pointer-events-none"
        );
      }
    };

    // Check initial scroll position
    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll, { passive: true });
    };
  }, []);

  const onClickBtn = () =>
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });

  return (
    <button
      className={btnCls}
      onClick={onClickBtn}
      aria-label="Scroll to top of page"
    >
      <FaArrowUp aria-hidden="true" />
    </button>
  );
};

export default ScrollToTop;
