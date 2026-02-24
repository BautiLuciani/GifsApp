import type { Gif } from '../interface/gif.interface'

const getGifFileName = (gif: Gif) => {
    const safeTitle = gif.title
        ? gif.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')
        : 'gif';

    return `${safeTitle}-${gif.id}.gif`;
}

export default getGifFileName