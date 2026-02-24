import { useEffect, useState } from "react"
import GifList from "./components/GifList"
import Header from "./components/Header"
import PreviousSearches from "./components/PreviousSearches"
import SearchBar from "./components/SearchBar"
import useGifs from "./hooks/useGifs"
import FavoritesDrawler from "./components/FavoritesDrawler"

const GifsApp = () => {

    const { gifs, previousSearch, isLoading, hasSearched, error, hasMore, handleSearch, handlePreviousSearch, loadMore, currentQuery, trendingSearches } = useGifs()
    const [isFavoritesOpen, setIsFavoritesOpen] = useState(false)
    const [showScrollTop, setShowScrollTop] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setShowScrollTop(window.scrollY > 300);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            <div className="lava-background">
                <span className="blob blob-1"></span>
                <span className="blob blob-2"></span>
                <span className="blob blob-3"></span>
            </div>

            <Header
                title="Buscador de Gifs"
                description="Descubre y comparte el gif perfecto"
                isSearching={hasSearched}
            >
                <SearchBar
                    onQuery={handleSearch}
                    placeholder="Buscar gifs"
                    buttonName="Buscar"
                />

                {!hasSearched && trendingSearches.length > 0 && (
                    <div className="trending-wrapper">
                        <div className="trending-searches">
                            {trendingSearches.map(term => (
                                <button
                                    key={term}
                                    className="trending-chip"
                                    onClick={() => handleSearch(term)}
                                >
                                    <div className="trending-label">
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="16"
                                            height="16"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="white"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        >
                                            <polyline points="22 7 13 16 9 12 2 19" />
                                            <polyline points="16 7 22 7 22 13" />
                                        </svg>
                                    </div>
                                    {term}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

            </Header>

            <button
                className="favorites-trigger"
                onClick={() => setIsFavoritesOpen(true)}
            >
                ❤️
            </button>

            {showScrollTop && (
                <button
                    className="scroll-top-trigger"
                    onClick={() =>
                        window.scrollTo({ top: 0, behavior: "smooth" })
                    }
                    aria-label="Volver arriba"
                >
                    ⬆️
                </button>
            )}

            <FavoritesDrawler
                isOpen={isFavoritesOpen}
                onClose={() => setIsFavoritesOpen(false)}
            />

            {previousSearch.length > 0 && (
                <PreviousSearches
                    searches={previousSearch}
                    onLabelClicked={handlePreviousSearch}
                />
            )}

            <GifList currentQuery={currentQuery} gifs={gifs} hasSearched={hasSearched} isLoading={isLoading} hasMore={hasMore} loadMore={loadMore} error={error}/>
        </>
    )
}

export default GifsApp