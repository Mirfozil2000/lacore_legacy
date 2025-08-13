"use client";

import { useEffect, useState } from "react";

export const IsWindowBiggerThan = (windowSize: number) => {
  const [windowWidth, setWindowWidth] = useState(1920);

  useEffect(() => {
    function handleResize() {
      setWindowWidth(window.innerWidth || 0);
    }
    window?.addEventListener("resize", handleResize);
    handleResize();
    return () => window?.removeEventListener("resize", handleResize);
  }, []);
  const result: [boolean, number] = [windowWidth > windowSize, windowWidth];
  return result;
};
