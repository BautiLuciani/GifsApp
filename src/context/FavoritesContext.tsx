import React, { createContext, useContext, useEffect, useState } from "react"
import type { Gif } from "../interface/gif.interface"

interface FavoritesContextType {
    favorites: Gif[],
    isFavorite: (id: string) => boolean,
    toggleFavorite: (gif: Gif) => void
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined)

const STORAGE_KEY = 'gif-favorites';

export const FavoritesProvider = ({ children }: { children: React.ReactNode }) => {
    const [favorites, setFavorites] = useState<Gif[]>(() => {
        const stored = localStorage.getItem(STORAGE_KEY);
        return stored ? JSON.parse(stored) : [];
    });

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    }, [favorites]);

    const isFavorite = (id: string) =>
        favorites.some(gif => gif.id === id);

    const toggleFavorite = (gif: Gif) => {
        setFavorites(prev => {
            const exists = prev.some(item => item.id === gif.id);
            return exists
                ? prev.filter(item => item.id !== gif.id)
                : [...prev, gif];
        });
    };
    
    return (
        <FavoritesContext.Provider
            value={{favorites, isFavorite, toggleFavorite}}
        >
            {children}
        </FavoritesContext.Provider>
    )
}

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites debe usarse dentro de FavoritesProvider');
  }
  return context;
};