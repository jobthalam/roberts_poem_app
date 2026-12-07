import Image from "next/image";
import Link from "next/link";
import styles from "./BrandLogo.module.scss";
import { BRAND_DATA } from "@/constants/header";

export default function BrandLogo({ onClick }) {
  return (
    <Link href={BRAND_DATA.href} className={styles.logo} onClick={onClick}>
      <Image
        src={BRAND_DATA.logo}
        alt={BRAND_DATA.alt}
        width={1024}
        height={849}
        priority
        className={styles.logoImg}
      />
    </Link>
  );
}
