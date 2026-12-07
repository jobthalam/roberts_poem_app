"use client";

import Link from "next/link";
import styles from "./DesktopNav.module.scss";
import { NAV_ITEMS } from "@/constants/header";
import MegaMenu from "@/components/layout/Header/components/MegaMenu/MegaMenu";

export default function DesktopNav({ activeId, onOpen, onClose }) {
  return (
    <nav className={styles.nav} aria-label="Main">
      <ul className={styles.menu}>
        {NAV_ITEMS.map((item) => {
          const hasDropdown = item.type !== "link";
          const isOpen = activeId === item.id;
          const isWide = item.type === "mega-demos";

          return (
            <li
              key={item.id}
              className={`${styles.item} ${!isWide ? styles.itemRel : ""} ${
                item.isActive ? styles.itemActive : ""
              }`}
              onMouseEnter={() => hasDropdown && onOpen(item.id)}
              onMouseLeave={() => hasDropdown && onClose()}
            >
              <Link
                href={item.href}
                className={styles.link}
                aria-expanded={hasDropdown ? isOpen : undefined}
              >
                <span>{item.label}</span>
                {hasDropdown && (
                  <svg
                    className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ""}`}
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                )}
              </Link>

              {hasDropdown && isOpen && (
                <MegaMenu item={item} onClose={onClose} />
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
