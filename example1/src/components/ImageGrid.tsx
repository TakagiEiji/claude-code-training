"use client";

import Image from "next/image";
import type { UnsplashImage } from "@/types/unsplash";
import styles from "./ImageGrid.module.css";

interface ImageGridProps {
  images: UnsplashImage[];
  onImageClick: (image: UnsplashImage) => void;
}

export default function ImageGrid({ images, onImageClick }: ImageGridProps) {
  if (images.length === 0) {
    return null;
  }

  return (
    <div className={styles.grid}>
      {images.map((image) => (
        <div
          key={image.id}
          className={styles.gridItem}
          onClick={() => onImageClick(image)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onImageClick(image);
            }
          }}
          role="button"
          tabIndex={0}
        >
          <Image
            src={image.urls.small}
            alt={image.alt_description || image.description || "Unsplash image"}
            width={400}
            height={300}
            className={styles.image}
            loading="lazy"
          />
          <div className={styles.overlay}>
            <div className={styles.photographer}>
              <Image
                src={image.user.profile_image.small}
                alt={image.user.name}
                width={32}
                height={32}
                className={styles.avatar}
              />
              <span className={styles.name}>{image.user.name}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
