import { useState } from "react";
import type { Gif } from "../interface/gif.interface";
import getGifFileName from "../utils/getGifFileName";
import { useFavorites } from "../context/FavoritesContext";
import GifSkeleton from "./GifSkeleton";

interface Props {
    gif: Gif;
    skeletonColor?: string
}

const GifCard = ({ gif, skeletonColor = "skeleton-blue" }: Props) => {
    const { isFavorite, toggleFavorite } = useFavorites();
    const favorite = isFavorite(gif.id);

    const [copied, setCopied] = useState(false);
    const [downloading, setDownloading] = useState(false);
    const [loaded, setLoaded] = useState(false);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(gif.url);
            setCopied(true);
            setTimeout(() => setCopied(false), 1200);
        } catch (error) {
            console.error("Error al copiar el link", error);
        }
    };

    const handleDownload = async () => {
        try {
            setDownloading(true);

            const response = await fetch(gif.url);
            const blob = await response.blob();
            const url = URL.createObjectURL(blob);

            const a = document.createElement("a");
            a.href = url;
            a.download = getGifFileName(gif);
            document.body.appendChild(a);
            a.click();
            a.remove();

            URL.revokeObjectURL(url);
        } catch (error) {
            console.error("Error al descargar el gif", error);
            window.open(gif.url, "_blank");
        } finally {
            setDownloading(false);
        }
    };

    return (
        <div className="gif-card">
            {/* 👇 Skeleton mientras NO está cargado */}
            {!loaded && <GifSkeleton colorClass={skeletonColor} />}

            <img
                src={gif.url}
                alt={gif.title}
                loading="lazy"
                onLoad={() => setLoaded(true)}
                className={`gif-image ${loaded ? "loaded" : ""}`}
            />


            {loaded && (
                <div className="gif-overlay">
                    <button
                        className={`gif-action ${favorite ? "active" : ""}`}
                        onClick={() => toggleFavorite(gif)}
                        aria-label="Agregar a favoritos"
                    >
                        ❤️
                    </button>

                    <button
                        className="gif-action"
                        onClick={handleCopy}
                        aria-label="Copiar link"
                    >
                        {copied ? "✅" : "🔗"}
                    </button>

                    <button
                        className="gif-action"
                        onClick={handleDownload}
                        disabled={downloading}
                        aria-label="Descargar gif"
                    >
                        {downloading ? "⏳" : "⬇️"}
                    </button>
                </div>
            )}
        </div>
    );
};

export default GifCard;