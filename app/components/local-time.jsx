"use client";

import { useEffect, useState } from "react";
import { BsClockFill } from "react-icons/bs";

export const LocalTime = () => {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const calgaryTime = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/Edmonton",
        hour: "numeric",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      }).format(new Date());

      setTime(calgaryTime);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  if (!time) {
    return null;
  }

  return (
    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-pink-600/20 to-violet-600/20 border border-pink-500/30 backdrop-blur-sm">
      <BsClockFill className="text-base text-pink-400" />
      <span className="text-sm font-medium text-white">
        Calgary, AB · {time}
      </span>
    </div>
  );
};
