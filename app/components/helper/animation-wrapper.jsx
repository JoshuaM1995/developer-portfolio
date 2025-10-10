"use client";

import { useState, useEffect, useRef } from "react";
import ClientMotion from "./client-motion";
import useReducedMotion from "./use-reduced-motion";

// Custom hook to check if element is in viewport on mount
const useInViewportOnMount = () => {
  const [isInViewport, setIsInViewport] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const checkInViewport = () => {
      if (ref.current) {
        const rect = ref.current.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
        setIsInViewport(isVisible);
      }
    };

    // Check immediately and after a short delay to ensure DOM is ready
    checkInViewport();
    const timeoutId = setTimeout(checkInViewport, 100);

    return () => clearTimeout(timeoutId);
  }, []);

  return { ref, isInViewport };
};

const AnimationContainer = ({ children, className = "", ...props }) => {
  const [isMobile, setIsMobile] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const { prefersReducedMotion } = useReducedMotion();
  const { ref, isInViewport } = useInViewportOnMount();

  useEffect(() => {
    setIsMounted(true);
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Always return a regular div during SSR and initial render
  if (!isMounted) {
    return <div className={className}>{children}</div>;
  }

  // If user prefers reduced motion, return a static div
  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  // Only use motion.div after client-side hydration
  return (
    <ClientMotion
      ref={ref}
      className={className}
      initial="hidden"
      animate={isInViewport ? "visible" : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: isMobile ? 1.8 : 2.5,
        ease: "easeOut",
      }}
      {...props}
    >
      {children}
    </ClientMotion>
  );
};

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const fadeInLeft = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0 },
};

const fadeInRight = {
  hidden: { opacity: 0, x: 20 },
  visible: { opacity: 1, x: 0 },
};

const fadeInDown = {
  hidden: { opacity: 0, y: -20 },
  visible: { opacity: 1, y: 0 },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1 },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const staggerContainerFast = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const staggerContainerSlow = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
    },
  },
};

const FadeInUp = ({ children, className = "", delay = 0, ...props }) => {
  const [isMobile, setIsMobile] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const { prefersReducedMotion } = useReducedMotion();
  const { ref, isInViewport } = useInViewportOnMount();

  useEffect(() => {
    setIsMounted(true);
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  if (!isMounted) {
    return <div className={className}>{children}</div>;
  }

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <ClientMotion
      ref={ref}
      className={className}
      variants={fadeInUp}
      initial="hidden"
      animate={isInViewport ? "visible" : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        duration: isMobile ? 1.2 : 1.5,
        ease: [0.6, -0.05, 0.01, 0.99],
        delay,
      }}
      {...props}
    >
      {children}
    </ClientMotion>
  );
};

const FadeInLeft = ({ children, className = "", delay = 0, ...props }) => {
  const [isMobile, setIsMobile] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const { prefersReducedMotion } = useReducedMotion();
  const { ref, isInViewport } = useInViewportOnMount();

  useEffect(() => {
    setIsMounted(true);
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  if (!isMounted) {
    return <div className={className}>{children}</div>;
  }

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <ClientMotion
      ref={ref}
      className={className}
      variants={fadeInLeft}
      initial="hidden"
      animate={isInViewport ? "visible" : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        duration: isMobile ? 1.2 : 1.5,
        ease: [0.6, -0.05, 0.01, 0.99],
        delay,
      }}
      {...props}
    >
      {children}
    </ClientMotion>
  );
};

const FadeInRight = ({ children, className = "", delay = 0, ...props }) => {
  const [isMobile, setIsMobile] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const { prefersReducedMotion } = useReducedMotion();
  const { ref, isInViewport } = useInViewportOnMount();

  useEffect(() => {
    setIsMounted(true);
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  if (!isMounted) {
    return <div className={className}>{children}</div>;
  }

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <ClientMotion
      ref={ref}
      className={className}
      variants={fadeInRight}
      initial="hidden"
      animate={isInViewport ? "visible" : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        duration: isMobile ? 1.2 : 1.5,
        ease: [0.6, -0.05, 0.01, 0.99],
        delay,
      }}
      {...props}
    >
      {children}
    </ClientMotion>
  );
};

const FadeInDown = ({ children, className = "", delay = 0, ...props }) => {
  const [isMobile, setIsMobile] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const { prefersReducedMotion } = useReducedMotion();
  const { ref, isInViewport } = useInViewportOnMount();

  useEffect(() => {
    setIsMounted(true);
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  if (!isMounted) {
    return <div className={className}>{children}</div>;
  }

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <ClientMotion
      ref={ref}
      className={className}
      variants={fadeInDown}
      initial="hidden"
      animate={isInViewport ? "visible" : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        duration: isMobile ? 1.2 : 1.5,
        ease: [0.6, -0.05, 0.01, 0.99],
        delay,
      }}
      {...props}
    >
      {children}
    </ClientMotion>
  );
};

const ScaleIn = ({ children, className = "", delay = 0, ...props }) => {
  const [isMobile, setIsMobile] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const { prefersReducedMotion } = useReducedMotion();
  const { ref, isInViewport } = useInViewportOnMount();

  useEffect(() => {
    setIsMounted(true);
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  if (!isMounted) {
    return <div className={className}>{children}</div>;
  }

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <ClientMotion
      ref={ref}
      className={className}
      variants={scaleIn}
      initial="hidden"
      animate={isInViewport ? "visible" : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        duration: isMobile ? 1.2 : 1.5,
        ease: [0.6, -0.05, 0.01, 0.99],
        delay,
      }}
      {...props}
    >
      {children}
    </ClientMotion>
  );
};

const StaggerContainer = ({
  children,
  className = "",
  speed = "normal",
  ...props
}) => {
  const variants =
    speed === "fast"
      ? staggerContainerFast
      : speed === "slow"
      ? staggerContainerSlow
      : staggerContainer;

  return (
    <AnimationContainer className={className} variants={variants} {...props}>
      {children}
    </AnimationContainer>
  );
};

// Special component for hero section that animates on page load
const FadeInUpOnLoad = ({ children, className = "", delay = 0, ...props }) => {
  const [isMobile, setIsMobile] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const { prefersReducedMotion } = useReducedMotion();

  useEffect(() => {
    setIsMounted(true);
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  if (!isMounted) {
    return <div className={className}>{children}</div>;
  }

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <ClientMotion
      className={className}
      variants={fadeInUp}
      initial="hidden"
      animate="visible"
      transition={{
        duration: isMobile ? 1.2 : 1.5,
        ease: [0.6, -0.05, 0.01, 0.99],
        delay,
      }}
      {...props}
    >
      {children}
    </ClientMotion>
  );
};

const FadeInRightOnLoad = ({
  children,
  className = "",
  delay = 0,
  ...props
}) => {
  const [isMobile, setIsMobile] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const { prefersReducedMotion } = useReducedMotion();

  useEffect(() => {
    setIsMounted(true);
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  if (!isMounted) {
    return <div className={className}>{children}</div>;
  }

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <ClientMotion
      className={className}
      variants={fadeInRight}
      initial="hidden"
      animate="visible"
      transition={{
        duration: isMobile ? 1.2 : 1.5,
        ease: [0.6, -0.05, 0.01, 0.99],
        delay,
      }}
      {...props}
    >
      {children}
    </ClientMotion>
  );
};

const FadeInLeftOnLoad = ({
  children,
  className = "",
  delay = 0,
  ...props
}) => {
  const [isMobile, setIsMobile] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const { prefersReducedMotion } = useReducedMotion();

  useEffect(() => {
    setIsMounted(true);
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  if (!isMounted) {
    return <div className={className}>{children}</div>;
  }

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <ClientMotion
      className={className}
      variants={fadeInLeft}
      initial="hidden"
      animate="visible"
      transition={{
        duration: isMobile ? 1.2 : 1.5,
        ease: [0.6, -0.05, 0.01, 0.99],
        delay,
      }}
      {...props}
    >
      {children}
    </ClientMotion>
  );
};

const FadeInDownOnLoad = ({
  children,
  className = "",
  delay = 0,
  ...props
}) => {
  const [isMobile, setIsMobile] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const { prefersReducedMotion } = useReducedMotion();

  useEffect(() => {
    setIsMounted(true);
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  if (!isMounted) {
    return <div className={className}>{children}</div>;
  }

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <ClientMotion
      className={className}
      variants={fadeInDown}
      initial="hidden"
      animate="visible"
      transition={{
        duration: isMobile ? 1.2 : 1.5,
        ease: [0.6, -0.05, 0.01, 0.99],
        delay,
      }}
      {...props}
    >
      {children}
    </ClientMotion>
  );
};

export {
  AnimationContainer,
  FadeInUp,
  FadeInLeft,
  FadeInRight,
  FadeInDown,
  ScaleIn,
  StaggerContainer,
  FadeInUpOnLoad,
  FadeInRightOnLoad,
  FadeInLeftOnLoad,
  FadeInDownOnLoad,
  fadeInUp,
  fadeInLeft,
  fadeInRight,
  fadeInDown,
  scaleIn,
  staggerContainer,
  staggerContainerFast,
  staggerContainerSlow,
};
