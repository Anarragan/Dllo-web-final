import type { Song, SongPage } from "./types";

const BASE_URL = "https://itunes.apple.com/search";
const SEARCH_TERM = "jazz";
export const PAGE_SIZE = 12;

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

// iTunes no devuelve el total de resultados: se pide uno de más para saber si hay página siguiente.
export async function fetchSongs(page: number): Promise<SongPage> {
  const offset = (page - 1) * PAGE_SIZE;
  const params = new URLSearchParams({
    term: SEARCH_TERM,
    media: "music",
    entity: "song",
    limit: String(PAGE_SIZE + 1),
    offset: String(offset),
  });
  const res = await fetch(`${BASE_URL}?${params}`);
  if (!res.ok) throw new Error(`Error ${res.status} al consultar la API`);
  const data: ApiResponse = await res.json();
  return {
    songs: data.results.slice(0, PAGE_SIZE).map(toSong),
    hasNext: data.results.length > PAGE_SIZE,
  };
}
