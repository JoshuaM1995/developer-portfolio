"use client";

import Lottie from "lottie-react";
import useReducedMotion from "./use-reduced-motion";

const AnimationLottie = ({ animationPath, width }) => {
  const { prefersReducedMotion } = useReducedMotion();

  const defaultOptions = {
    loop: !prefersReducedMotion,
    autoplay: !prefersReducedMotion,
    animationData: animationPath,
    style: {
      width: "95%",
    },
  };

  return <Lottie {...defaultOptions} />;
};

export default AnimationLottie;
