import Image from "next/image";
import Link from "next/link";
import styles from "./SideRoomCard.module.scss";
import RoomIcon from "@/components/screens/Home/sections/Rooms/components/RoomIcon/RoomIcon";

export default function SideRoomCard({ room }) {
  return (
    <article className={styles.card}>
      <div className={styles.media}>
        <Image
          src={room.image}
          alt={room.alt}
          fill
          sizes="(max-width: 991px) 100vw, 320px"
          className={styles.img}
        />
        <span className={styles.viewChip}>
          <RoomIcon name="eye" size={14} />
          <span>{room.viewChip}</span>
        </span>
      </div>

      <div className={styles.body}>
        <div className={styles.price}>{room.priceLabel}</div>
        <h3 className={styles.name}>
          <Link href={room.href}>{room.name}</Link>
        </h3>
        <p className={styles.text}>{room.description}</p>
        <p className={styles.meta}>
          {room.size} · {room.guestsFeature} · {room.bedFeature}
        </p>
        <Link href={room.href} className={styles.more}>
          <span>{room.detailsLabel}</span>
          <RoomIcon name="arrowRight" size={15} />
        </Link>
      </div>
    </article>
  );
}
