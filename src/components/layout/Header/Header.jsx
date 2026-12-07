"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import styles from "./Header.module.scss";
import { HEADER_CTA } from "@/constants/header";
import Topbar from "@/components/layout/Header/components/Topbar/Topbar";
import BrandLogo from "@/components/layout/Header/components/BrandLogo/BrandLogo";
import DesktopNav from "@/components/layout/Header/components/DesktopNav/DesktopNav";
import MobileDrawer from "@/components/layout/Header/components/MobileDrawer/MobileDrawer";

export default function Header() {
  const [isStuck, setIsStuck] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsStuck(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setActiveDropdown(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleOpenDropdown = (id) => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setActiveDropdown(id);
  };

  const handleCloseDropdown = () => {
    closeTimerRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 120);
  };

  return (
    <div className={styles.wrapper}>
      <Topbar />

      <header className={`${styles.header} ${isStuck ? styles.stuck : ""}`}>
        <div className={styles.inner}>
          <BrandLogo />

          <DesktopNav
            activeId={activeDropdown}
            onOpen={handleOpenDropdown}
            onClose={handleCloseDropdown}
          />

          <div className={styles.actions}>
            <Link
              href={HEADER_CTA.href}
              className={styles.bookBtn}
              aria-label={HEADER_CTA.label}
            >
              {HEADER_CTA.label}
            </Link>

            <button
              type="button"
              className={styles.burger}
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <MobileDrawer isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </div>
  );
}
