"use client";

import { useEffect, useState } from "react";
import { BsEyeFill } from "react-icons/bs";

export const VisitorCounter = () => {
  const [count, setCount] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const trackVisitor = async () => {
      try {
        const response = await fetch("/api/visitors", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
        });

        if (!response.ok) {
          throw new Error("Failed to track visitor");
        }

        const data = await response.json();
        setCount(data.count);
      } catch (err) {
        console.error("Error tracking visitor:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    trackVisitor();
  }, []);

  if (error || loading) {
    return null;
  }

  return (
    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-violet-600/20 to-pink-600/20 border border-violet-500/30 backdrop-blur-sm">
      <BsEyeFill className="text-base text-violet-400" />
      <span className="text-sm font-medium text-white">
        {count?.toLocaleString() || 0} Visitor{count !== 1 ? "s" : ""}
      </span>
    </div>
  );
};
