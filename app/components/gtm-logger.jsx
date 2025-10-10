"use client";

import { useEffect } from "react";

export default function GTMLogger() {
  useEffect(() => {
    console.log("RootLayout 2", { gtmId: process.env.NEXT_PUBLIC_GTM });
  }, []);

  return null; // This component renders nothing
}
