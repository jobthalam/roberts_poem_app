import Image from "next/image";
import Link from "next/link";
import styles from "./FeaturedRoomCard.module.scss";
import RoomIcon from "@/components/screens/Home/sections/Rooms/components/RoomIcon/RoomIcon";

export default function FeaturedRoomCard({ room }) {
  return (
    <article className={styles.card}>
      <div className={styles.media}>
        <Image
          src={room.image}
          alt={room.alt}
          fill
          sizes="(max-width: 991px) 100vw, 660px"
          className={styles.img}
        />

        {room.badge && (
          <div className={styles.badge}>
            <RoomIcon name="heart" size={14} className={styles.heartIcon} />
            <span>{room.badge}</span>
          </div>
        )}

        <div className={styles.priceTag}>
          <div className={styles.flip}>
            <span>{room.priceLabel}</span>
            <span>{room.flipCta}</span>
          </div>
        </div>

        <div className={styles.photos}>
          <RoomIcon name="images" size={15} />
          <span>{room.photosCount}</span>
        </div>

        <div className={styles.drawer}>
          <div className={styles.drawerCell}>
            <span className={styles.drawerKey}>Size</span>
            <span className={styles.drawerVal}>{room.size}</span>
          </div>
          <div className={styles.drawerCell}>
            <span className={styles.drawerKey}>Guests</span>
            <span className={styles.drawerVal}>{room.guests}</span>
          </div>
          <div className={styles.drawerCell}>
            <span className={styles.drawerKey}>Bed</span>
            <span className={styles.drawerVal}>{room.bed}</span>
          </div>
          <div className={styles.drawerCell}>
            <span className={styles.drawerKey}>View</span>
            <span className={styles.drawerVal}>{room.view}</span>
          </div>
          <Link href={room.href} className={styles.drawerCta}>
            <span>{room.exploreLabel}</span>
            <RoomIcon name="arrowRight" size={15} />
          </Link>
        </div>
      </div>

      <div className={styles.body}>
        <h3 className={styles.name}>
          <Link href={room.href}>{room.name}</Link>
        </h3>
        <p className={styles.text}>{room.description}</p>

        <ul className={styles.features}>
          <li>
            <RoomIcon name="maximize" size={16} className={styles.featIcon} />
            <span>{room.size}</span>
          </li>
          <li>
            <RoomIcon name="users" size={16} className={styles.featIcon} />
            <span>{room.guestsFeature}</span>
          </li>
          <li>
            <RoomIcon name="bed" size={16} className={styles.featIcon} />
            <span>{room.bedFeature}</span>
          </li>
          <li>
            <RoomIcon name="pool" size={16} className={styles.featIcon} />
            <span>{room.highlight}</span>
          </li>
        </ul>

        <div className={styles.foot}>
          <span className={styles.ok}>
            <RoomIcon name="circleCheck" size={16} className={styles.okIcon} />
            <span>{room.cancellation}</span>
          </span>
          <Link href={room.href} className={styles.more}>
            <span>{room.detailsLabel}</span>
            <RoomIcon name="arrowRight" size={15} />
          </Link>
        </div>
      </div>
    </article>
  );
}
