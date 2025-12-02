"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import ImageGrid from "@/components/ImageGrid";
import ImageModal from "@/components/ImageModal";
import SearchForm from "@/components/SearchForm";
import type { UnsplashImage, UnsplashSearchResponse } from "@/types/unsplash";
import styles from "./SearchContainer.module.css";

export default function SearchContainer() {
  const [images, setImages] = useState<UnsplashImage[]>([]);
  const [selectedImage, setSelectedImage] = useState<UnsplashImage | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);

  const observerTarget = useRef<HTMLDivElement>(null);

  // searchImagesをuseCallbackでメモ化（依存配列の問題を修正）
  const searchImages = useCallback(async (searchQuery: string, pageNum: number = 1) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `/api/unsplash/search?query=${encodeURIComponent(searchQuery)}&page=${pageNum}&per_page=12`,
      );

      if (!response.ok) {
        throw new Error("画像の検索に失敗しました");
      }

      const data: UnsplashSearchResponse = await response.json();

      if (pageNum === 1) {
        setImages(data.results);
      } else {
        setImages((prev) => [...prev, ...data.results]);
      }

      setHasMore(pageNum < data.total_pages);
    } catch (err) {
      setError(err instanceof Error ? err.message : "エラーが発生しました");
    } finally {
      setIsLoading(false);
    }
  }, []); // 依存配列は空（state更新関数は安定している）

  const handleSearch = useCallback(
    (searchQuery: string) => {
      setQuery(searchQuery);
      setPage(1);
      setImages([]);
      searchImages(searchQuery, 1);
    },
    [searchImages],
  );

  // loadMoreにsearchImagesを依存配列に追加（依存配列の問題を修正）
  const loadMore = useCallback(() => {
    if (!isLoading && hasMore && query) {
      const nextPage = page + 1;
      setPage(nextPage);
      searchImages(query, nextPage);
    }
  }, [isLoading, hasMore, query, page, searchImages]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          loadMore();
        }
      },
      { threshold: 0.1 },
    );

    const currentTarget = observerTarget.current;
    if (currentTarget) {
      observer.observe(currentTarget);
    }

    return () => {
      if (currentTarget) {
        observer.unobserve(currentTarget);
      }
    };
  }, [loadMore]);

  // メモ化されたコールバック
  const handleImageClick = useCallback((image: UnsplashImage) => {
    setSelectedImage(image);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedImage(null);
  }, []);

  return (
    <>
      <SearchForm onSearch={handleSearch} isLoading={isLoading} />

      {error && <div className={styles.error}>{error}</div>}

      {!isLoading && images.length === 0 && query && (
        <div className={styles.empty}>
          <p>「{query}」の検索結果が見つかりませんでした</p>
        </div>
      )}

      {images.length === 0 && !query && !isLoading && (
        <div className={styles.empty}>
          <p>検索キーワードを入力してください</p>
        </div>
      )}

      <ImageGrid images={images} onImageClick={handleImageClick} />

      {hasMore && <div ref={observerTarget} className={styles.loadingTrigger} />}

      {isLoading && page > 1 && <div className={styles.loading}>読み込み中...</div>}

      <ImageModal image={selectedImage} onClose={handleCloseModal} />
    </>
  );
}
