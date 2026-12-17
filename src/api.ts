import type { Song, SongPage } from "./types";

const BASE_URL = "https://itunes.apple.com/search";
export const PAGE_SIZE = 12;
const MAX_RESULTS = 200; // máximo que permite iTunes por petición

interface ApiTrack {
  trackId: number;
  trackName: string;
  artistName: string;
  artworkUrl100: string;
  releaseDate: string;
}

interface ApiResponse {
  results: ApiTrack[];
}

function toSong(t: ApiTrack): Song {
  return {
    id: t.trackId,
    title: t.trackName,
    artist: t.artistName,
    image: t.artworkUrl100.replace("100x100", "300x300"),
    year: new Date(t.releaseDate).getFullYear(),
  };
}

// iTunes Search no tiene "charts": el carrusel inicial usa una búsqueda por defecto.
const FEATURED_TERM = "top hits";

export async function fetchFeatured(): Promise<Song[]> {
  const { songs } = await fetchSongs(FEATURED_TERM, 1);
  return songs;
}

// iTunes no devuelve el total de resultados: se pide uno de más para saber si hay página siguiente.
export async function fetchSongs(term: string, page: number): Promise<SongPage> {
  const start = (page - 1) * PAGE_SIZE;
  const end = page * PAGE_SIZE;
  const params = new URLSearchParams({
    term,
    media: "music",
    entity: "song",
    // iTunes ignora "offset": se piden los resultados hasta esta página (+1) y se recorta aquí.
    limit: String(Math.min(end + 1, MAX_RESULTS)),
  });
  const res = await fetch(`${BASE_URL}?${params}`);
  if (!res.ok) throw new Error(`Error ${res.status} al consultar la API`);
  const data: ApiResponse = await res.json();
  return {
    songs: data.results.slice(start, end).map(toSong),
    hasNext: data.results.length > end,
  };
}
