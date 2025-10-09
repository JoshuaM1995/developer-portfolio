"use client";

import { motion } from "motion/react";
import { useState, useEffect } from "react";

const ClientMotion = ({ children, as = "div", ...props }) => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Motion-specific props that should not be passed to DOM elements
  const motionProps = [
    "initial",
    "animate",
    "exit",
    "transition",
    "variants",
    "whileHover",
    "whileTap",
    "whileFocus",
    "whileInView",
    "whileDrag",
    "drag",
    "dragConstraints",
    "dragElastic",
    "dragMomentum",
    "dragPropagation",
    "dragSnapToOrigin",
    "dragTransition",
    "dragControls",
    "onDrag",
    "onDragStart",
    "onDragEnd",
    "onHoverStart",
    "onHoverEnd",
    "onTap",
    "onTapStart",
    "onTapCancel",
    "onViewportEnter",
    "onViewportLeave",
    "viewport",
    "layout",
    "layoutId",
    "layoutDependency",
    "layoutScroll",
    "layoutRoot",
    "transformTemplate",
    "transformValues",
    "custom",
    "inherit",
    "style",
  ];

  if (!isMounted) {
    const Component = as;
    // Filter out Motion-specific props for SSR
    const domProps = Object.fromEntries(
      Object.entries(props).filter(([key]) => !motionProps.includes(key))
    );
    return <Component {...domProps}>{children}</Component>;
  }

  const MotionComponent = motion[as] || motion.div;
  return <MotionComponent {...props}>{children}</MotionComponent>;
};

export default ClientMotion;
