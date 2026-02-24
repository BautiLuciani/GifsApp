import { useFavorites } from "../context/FavoritesContext"
import GifCard from "./GifCard"

interface Props {
    isOpen: boolean,
    onClose: () => void
}

const FavoritesDrawler = ({ isOpen, onClose }: Props) => {
    const { favorites } = useFavorites()
    if (!isOpen) return null

    return (
        <>
            <div className="favorites-overlay" onClick={onClose} />

            <aside className="favorites-drawer">
                <header className="favorites-header">
                    <h2>Favoritos</h2>
                    <button onClick={onClose}>✕</button>
                </header>

                <div className="favorites-content">
                    {favorites.length === 0 ? (
                        <div className="favorites-empty">
                            <p>Todavía no agregaste favoritos ❤️</p>
                        </div>
                    ) : (
                        <div className="favorites-grid">
                            {favorites.map(gif => (
                                <GifCard key={gif.id} gif={gif} />
                            ))}
                        </div>
                    )}
                </div>
            </aside>
        </>
    )
}

export default FavoritesDrawler