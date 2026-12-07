"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AOS from "aos";
import styles from "./Rooms.module.scss";
import { ROOM_FILTERS, ROOMS_DATA, ROOMS_HEADER } from "@/constants/rooms";
import FeaturedRoomCard from "@/components/screens/Home/sections/Rooms/components/FeaturedRoomCard/FeaturedRoomCard";
import SideRoomCard from "@/components/screens/Home/sections/Rooms/components/SideRoomCard/SideRoomCard";

export default function Rooms() {
  const [activeFilter, setActiveFilter] = useState("all");

  useEffect(() => {
    AOS.refresh();
  }, [activeFilter]);

  const filteredRooms =
    activeFilter === "all"
      ? ROOMS_DATA.slice(0, 3)
      : ROOMS_DATA.filter((room) => room.category === activeFilter);

  const featuredRoom = filteredRooms[0];
  const sideRooms = filteredRooms.slice(1);

  return (
    <section id="rooms" className={styles.rooms} aria-label="Rooms & Villas">
      <div className={styles.wrap}>
        <div className={styles.head} data-aos="fade-up">
          <div className={styles.copy}>
            <div className={styles.eyebrow}>
              <span className={styles.eyebrowLine} aria-hidden="true" />
              <span>{ROOMS_HEADER.eyebrow}</span>
            </div>
            <h2 className={styles.title}>{ROOMS_HEADER.title}</h2>
            <p className={styles.intro}>{ROOMS_HEADER.intro}</p>
          </div>

          <div className={styles.tools}>
            <nav className={styles.pills} aria-label="Room types">
              {ROOM_FILTERS.map((filter) => {
                const isActive = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    aria-pressed={isActive}
                    className={`${styles.pill} ${isActive ? styles.pillOn : ""}`}
                    onClick={() => setActiveFilter(filter.id)}
                  >
                    <span>{filter.label}</span>
                    <span className={styles.pillCount}>{filter.count}</span>
                  </button>
                );
              })}
            </nav>

            <Link href={ROOMS_HEADER.ctaHref} className={styles.allBtn}>
              {ROOMS_HEADER.ctaLabel}
            </Link>
          </div>
        </div>

        <div className={styles.grid}>
          {featuredRoom && <FeaturedRoomCard room={featuredRoom} />}

          {sideRooms.length > 0 && (
            <div className={styles.side}>
              {sideRooms.map((room, idx) => (
                <SideRoomCard key={room.id} room={room} aosDelay={140 + idx * 100} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
