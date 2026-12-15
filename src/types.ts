export interface Song {
  id: number;
  title: string;
  artist: string;
  image: string;
  year: number;
}

export interface SongPage {
  songs: Song[];
  hasNext: boolean;
}
