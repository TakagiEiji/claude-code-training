import type { Metadata } from "next";
import SearchContainer from "@/components/SearchContainer";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "画像検索 | Next.js Image Search",
  description: "Unsplashから美しい写真を検索",
};

export default function SearchPage() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>画像検索</h1>
        <p className={styles.subtitle}>Unsplashから美しい写真を検索</p>
      </header>

      <SearchContainer />
    </div>
  );
}
