"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "./ProductPage.module.css";

// Drawn stand-ins. To use real photos, add them to public/pegasus-43
// and change the src values here.
const photos = [
  { src: "/pegasus-43/1.svg", alt: "Side view of the shoe", fit: "contain", background: "#d2f832" },
  { src: "/pegasus-43/2.svg", alt: "Close view of the toe", fit: "cover", background: "#e4e6e6" },
  { src: "/pegasus-43/3.svg", alt: "Close view of the heel", fit: "cover", background: "#d2f832" },
] as const;

export default function PhotoStrip() {
  const [current, setCurrent] = useState(1);

  return (
    <div className={styles.photos}>
      <div
        className={styles.track}
        role="region"
        aria-label="Product photos"
        tabIndex={0}
        onScroll={(event) => {
          const { scrollLeft, clientWidth } = event.currentTarget;
          setCurrent(Math.round(scrollLeft / clientWidth) + 1);
        }}
      >
        {photos.map((photo, index) => (
          <div key={photo.src} className={styles.photo} style={{ background: photo.background }}>
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              data-testid={index === 0 ? "main-photo" : undefined}
              loading="eager"
              sizes="(min-width: 700px) 34vw, 100vw"
              style={{ objectFit: photo.fit }}
            />
          </div>
        ))}
      </div>
      <span className={styles.count} aria-hidden="true">
        {current}/{photos.length}
      </span>
    </div>
  );
}
