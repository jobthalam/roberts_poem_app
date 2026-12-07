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
  const [scrollState, setScrollState] = useState({
    isStuck: false,
    isFloating: false,
    isHidden: false,
  });
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimerRef = useRef(null);
  const lastScrollYRef = useRef(0);
  const topbarRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = Math.max(window.scrollY, 0);
      const topbarHeight = topbarRef.current ? topbarRef.current.offsetHeight : 0;
      const hideThreshold = topbarHeight + 100;
      const delta = currentY - lastScrollYRef.current;

      if (currentY <= topbarHeight) {
        lastScrollYRef.current = currentY;
        setScrollState({
          isStuck: false,
          isFloating: false,
          isHidden: false,
        });
        return;
      }

      if (Math.abs(delta) > 6) {
        lastScrollYRef.current = currentY;
      }

      setScrollState((prev) => {
        const nextFloating = currentY > hideThreshold ? true : prev.isFloating;
        let nextHidden = prev.isHidden;

        if (activeDropdown || mobileOpen) {
          nextHidden = false;
        } else if (currentY > hideThreshold && delta > 6) {
          nextHidden = true;
        } else if (delta < -6) {
          nextHidden = false;
        }

        if (
          prev.isStuck === true &&
          prev.isFloating === nextFloating &&
          prev.isHidden === nextHidden
        ) {
          return prev;
        }

        return {
          isStuck: true,
          isFloating: nextFloating,
          isHidden: nextHidden,
        };
      });
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [activeDropdown, mobileOpen]);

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

  const isHeaderHidden = scrollState.isHidden && !activeDropdown && !mobileOpen;

  return (
    <div className={styles.wrapper}>
      <div ref={topbarRef}>
        <Topbar />
      </div>

      <div
        className={`${styles.headerSlot} ${
          scrollState.isFloating ? styles.floatingSlot : ""
        }`}
      >
        <header
          className={`${styles.header} ${scrollState.isStuck ? styles.stuck : ""} ${
            scrollState.isFloating ? styles.floating : ""
          } ${isHeaderHidden ? styles.hidden : ""}`}
        >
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
      </div>

      <MobileDrawer isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </div>
  );
}
