import React from "react";
import styles from "./Home.module.scss";
import Hero from "./sections/Hero/Hero";
import Intro from "./sections/Intro/Intro";
import Rooms from "./sections/Rooms/Rooms";
import Amenities from "./sections/Amenities/Amenities";
import Offers from "./sections/Offers/Offers";
import Testimonials from "./sections/Testimonials/Testimonials";
import FinalCta from "./sections/FinalCta/FinalCta";
import Features from "./sections/Features/Features";

export default function Home() {
  return (
    <div className={styles.homeWrapper}>
      <Hero />
      <Intro />
      <Rooms />
      <Amenities />
      <Offers />
      <Testimonials />
      <FinalCta />
    </div>
  );
}
