"use client";

import Image from "next/image";
import { useEffect } from "react";
import type { UnsplashImage } from "@/types/unsplash";
import styles from "./ImageModal.module.css";

interface ImageModalProps {
  image: UnsplashImage | null;
  onClose: () => void;
}

export default function ImageModal({ image, onClose }: ImageModalProps) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    if (image) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [image, onClose]);

  if (!image) {
    return null;
  }

  return (
    <div
      className={styles.modalOverlay}
      onClick={onClose}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClose();
        }
      }}
      role="button"
      tabIndex={0}
      aria-label="Close modal"
    >
      <div
        className={styles.modalContent}
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        <button type="button" className={styles.closeButton} onClick={onClose}>
          ✕
        </button>

        <div className={styles.imageContainer}>
          <Image
            src={image.urls.regular}
            alt={image.alt_description || image.description || "Unsplash image"}
            width={image.width}
            height={image.height}
            className={styles.image}
            priority
          />
        </div>

        <div className={styles.imageInfo}>
          <div className={styles.photographer}>
            <Image
              src={image.user.profile_image.medium}
              alt={image.user.name}
              width={48}
              height={48}
              className={styles.avatar}
            />
            <div>
              <div className={styles.name}>{image.user.name}</div>
              <a
                href={image.user.links.html}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.username}
              >
                @{image.user.username}
              </a>
            </div>
          </div>

          {(image.description || image.alt_description) && (
            <p className={styles.description}>{image.description || image.alt_description}</p>
          )}

          <div className={styles.actions}>
            <a
              href={image.links.html}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.button}
            >
              Unsplashで見る
            </a>
            <a
              href={`${image.links.download}?force=true`}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.button}
            >
              ダウンロード
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
