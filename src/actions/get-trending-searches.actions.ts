import { giphyApi } from "../Api/gipfy.api";
import type { TrendingGifs } from "../interface/trending-searches.response";

export const GetTrendingSearches = async (): Promise<string[]> => {
    const response = await giphyApi<TrendingGifs>("/trending/searches")

    return response.data.data
};
