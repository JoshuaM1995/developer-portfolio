"use client";

import { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa6";

const DEFAULT_BTN_CLS =
  "fixed bottom-8 right-6 z-50 flex items-center justify-center rounded-full bg-gradient-to-r from-pink-500 to-violet-600 min-h-[44px] min-w-[44px] p-3 hover:text-xl transition-all duration-500 ease-out transform";
const SCROLL_THRESHOLD = 50;

const ScrollToTop = () => {
  const [btnCls, setBtnCls] = useState(
    DEFAULT_BTN_CLS + " translate-y-4 opacity-0 pointer-events-none"
  );

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > SCROLL_THRESHOLD) {
        setBtnCls(
          DEFAULT_BTN_CLS + " translate-y-0 opacity-100 pointer-events-auto"
        );
      } else {
        setBtnCls(
          DEFAULT_BTN_CLS + " translate-y-4 opacity-0 pointer-events-none"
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

  const onClickBtn = () => window.scrollTo({ top: 0, behavior: "smooth" });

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
