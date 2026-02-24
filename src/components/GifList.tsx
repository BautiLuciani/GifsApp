import type { Gif } from "../interface/gif.interface";
import EmptyState from "./EmptyState";
import GifCard from "./GifCard";
import GifSkeleton from "./GifSkeleton";

import InfiniteScroll from "react-infinite-scroll-component";
import Masonry from "react-masonry-css";

interface Props {
  gifs: Gif[];
  hasSearched: boolean;
  currentQuery: string | null;
  isLoading: boolean;
  hasMore: boolean;
  loadMore: () => void;
  error: string | null;
}

const SKELETON_COUNT = 8;

const skeletonColors = [
  "skeleton-blue",
  "skeleton-pink",
  "skeleton-green",
  "skeleton-purple",
];

// 👉 breakpoints para columnas (como Giphy)
const breakpointColumns = {
  default: 4, // desktop
  1200: 3,
  900: 2,
  600: 1,
};

const GifList = ({
  gifs,
  hasSearched,
  currentQuery,
  isLoading,
  hasMore,
  loadMore,
  error
}: Props) => {

  // ❌ ERROR
  if (error) {
    return (
      <div className="gifs-container gifs-visible">
        <EmptyState
          title="Algo salió mal 😢"
          description="No pudimos cargar los gifs. Intentá nuevamente."
        />
      </div>
    );
  }

  // 😕 SIN RESULTADOS
  if (hasSearched && !isLoading && gifs.length === 0) {
    return (
      <div className="gifs-container gifs-visible">
        <EmptyState
          title="No encontramos resultados"
          description={`No hay gifs para "${currentQuery}"`}
        />
      </div>
    );
  }

  return (
    <div
      key={currentQuery ?? "empty"}
      className={`gifs-container ${hasSearched ? "gifs-visible" : ""}`}
    >
      <InfiniteScroll
        dataLength={gifs.length}
        next={loadMore}
        hasMore={hasMore}
        loader={
          isLoading && (
            <div className="skeleton-wrapper">
              {Array.from({ length: SKELETON_COUNT }).map((_, i) => (
                <GifSkeleton
                  key={`skeleton-${i}`}
                  colorClass={skeletonColors[i % skeletonColors.length]}
                />
              ))}
            </div>
          )
        }
      >
        <Masonry
          breakpointCols={breakpointColumns}
          className="masonry-grid"
          columnClassName="masonry-column"
        >
          {gifs.map((gif, i) => (
            <GifCard key={gif.id} gif={gif} skeletonColor={skeletonColors[i % skeletonColors.length]}/>
          ))}
        </Masonry>
      </InfiniteScroll>
    </div>
  );
};

export default GifList;
