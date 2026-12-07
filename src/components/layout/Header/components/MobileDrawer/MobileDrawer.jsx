"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./MobileDrawer.module.scss";
import { HEADER_CTA, NAV_ITEMS, TOPBAR_DATA } from "@/constants/header";
import BrandLogo from "@/components/layout/Header/components/BrandLogo/BrandLogo";

export default function MobileDrawer({ isOpen, onClose }) {
  const [expandedId, setExpandedId] = useState(null);

  if (!isOpen) return null;

  const toggleItem = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <div className={styles.drawer} role="dialog" aria-modal="true" aria-label="Menu">
      <div className={styles.top}>
        <BrandLogo onClick={onClose} />
        <button
          type="button"
          className={styles.closeBtn}
          onClick={onClose}
          aria-label="Close menu"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>
      </div>

      <ul className={styles.list}>
        {NAV_ITEMS.map((item) => {
          const isExpanded = expandedId === item.id;

          if (item.type === "link") {
            return (
              <li key={item.id} className={styles.listItem}>
                <Link href={item.href} className={styles.link} onClick={onClose}>
                  {item.label}
                </Link>
              </li>
            );
          }

          const subLinks =
            item.type === "mega-demos"
              ? item.demos.map((d) => ({ label: d.title, href: d.href }))
              : item.type === "mega-cards"
              ? item.cards.map((c) => ({ label: c.title, href: c.href }))
              : item.type === "mega-columns"
              ? item.columns.flatMap((c) => c.links)
              : item.links.filter((l) => !l.separator);

          return (
            <li key={item.id} className={styles.listItem}>
              <button
                type="button"
                className={styles.toggle}
                aria-expanded={isExpanded}
                onClick={() => toggleItem(item.id)}
              >
                <span>{item.label}</span>
                <svg
                  className={`${styles.chevron} ${isExpanded ? styles.chevronOpen : ""}`}
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>

              {isExpanded && (
                <ul className={styles.sub}>
                  {subLinks.map((sub) => (
                    <li key={sub.label}>
                      <Link href={sub.href} onClick={onClose}>
                        {sub.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ul>

      <div className={styles.foot}>
        <Link href={HEADER_CTA.href} className={styles.cta} onClick={onClose}>
          {HEADER_CTA.label}
        </Link>
        <div className={styles.meta}>
          <a href={TOPBAR_DATA.phoneHref}>{TOPBAR_DATA.phone}</a>
          <a href={TOPBAR_DATA.emailHref}>{TOPBAR_DATA.email}</a>
        </div>
      </div>
    </div>
  );
}
