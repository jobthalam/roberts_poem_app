"use client";

import { useEffect } from "react";
import AOS from "aos";
import { SITE_INFO } from "@/constants/site";

export default function AosInit() {
  useEffect(() => {
    const initTimer = setTimeout(() => {
      AOS.init({
        duration: 750,
        easing: "ease-out-cubic",
        once: true,
        offset: 60,
      });
      AOS.refresh();
    }, SITE_INFO.preloaderDurationMs);

    const handleResize = () => {
      AOS.refresh();
    };

    window.addEventListener("resize", handleResize);

    return () => {
      clearTimeout(initTimer);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return null;
}
