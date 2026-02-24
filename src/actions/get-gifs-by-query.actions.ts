import type { GiphyResponse } from "../interface/giphy.response";
import type { Gif } from "../interface/gif.interface";
import { giphyApi } from "../Api/gipfy.api";

export const GetGifsByQuery = async(query: string, offset: number = 0, limit: number = 20): Promise<Gif[]> => {
    const response = await giphyApi<GiphyResponse>("/gifs/search", {
        params: {
            q: query,
            limit,
            offset
        }
    })

    return response.data.data.map(gif => ({
        id: gif.id,
        title: gif.title,
        url: gif.images.original.url,
        width: Number(gif.images.original.width),
        height: Number(gif.images.original.height)
    }))

}

