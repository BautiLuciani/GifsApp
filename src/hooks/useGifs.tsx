import { useEffect, useRef, useState } from "react";
import type { Gif } from "../interface/gif.interface";
import { GetGifsByQuery } from "../actions/get-gifs-by-query.actions";
import { GetTrendingSearches } from "../actions/get-trending-searches.actions";

const LIMIT = 20

const useGifs = () => {
    const [previousSearch, setPreviousSearch] = useState<string[]>([])
    const [gifs, setGifs] = useState<Gif[]>([])
    const [currentQuery, setCurrentQuery] = useState<string | null>(null)

    const gifsCache = useRef<Record<string, Gif[]>>({})

    const [offset, setOffset] = useState(0)
    const [isLoading, setIsLoading] = useState(false)
    const [hasSearched, setHasSearched] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [hasMore, setHasMore] = useState(true)

    const [trendingSearches, setTrendingSearches] = useState<string[]>([]);

    useEffect(() => {
        const fetchTrendingSearches = async () => {
            try {
                const searches = await GetTrendingSearches();
                setTrendingSearches(searches.slice(0, 10)); // limitamos a 10
            } catch {
                console.warn("No se pudieron cargar las búsquedas en tendencia");
            }
        };

        fetchTrendingSearches();
    }, []);

    const fetchGifs = async (
        term: string,
        offsetParam: number,
        newSearch = false
    ) => {
        try {
            setIsLoading(true)
            setError(null)

            const cacheKey = `${term}-${offsetParam}`

            if (gifsCache.current[cacheKey]) {
                setGifs(prev =>
                    newSearch
                        ? gifsCache.current[cacheKey]
                        : [...prev, ...gifsCache.current[cacheKey]]
                )
                return
            }

            const newGifs = await GetGifsByQuery(term, offsetParam, LIMIT)

            if (newGifs.length < LIMIT) {
                setHasMore(false)
            }

            gifsCache.current[cacheKey] = newGifs

            setGifs(prev =>
                newSearch ? newGifs : [...prev, ...newGifs]
            )
        } catch {
            setError("Ocurrió un error al buscar gifs")
            setGifs([])
        } finally {
            setIsLoading(false)
        }
    }

    const handleSearch = async (query: string) => {
        if (!query.trim()) return

        query = query.toLowerCase().trim()
        if (previousSearch.includes(query)) return

        setPreviousSearch(prev => [query, ...prev].slice(0, 8))
        setHasSearched(true)
        setCurrentQuery(query)
        setOffset(0)
        setHasMore(true)
        setGifs([])

        await fetchGifs(query, 0, true)
    }

    const handlePreviousSearch = async (term: string) => {
        setCurrentQuery(term)
        setOffset(0)
        setHasMore(true)
        setGifs([])

        await fetchGifs(term, 0, true)
    }

    const loadMore = async () => {
        if (!currentQuery || isLoading || !hasMore) return;
        setOffset(prev => prev + LIMIT);
    };

    useEffect(() => {
        if (offset === 0 || !currentQuery) return;
        fetchGifs(currentQuery, offset);
    }, [offset]);

    return {
        gifs,
        previousSearch,
        isLoading,
        hasSearched,
        error,
        hasMore,
        handlePreviousSearch,
        handleSearch,
        loadMore,
        currentQuery,
        trendingSearches
    }
}

export default useGifs