import type { Song } from "../types";

export function createCard(song: Song): HTMLElement {
  const card = document.createElement("article");
  card.className = "card";

  const img = document.createElement("img");
  img.src = song.image;
  img.alt = `Portada de ${song.title}`;
  img.loading = "lazy";

  const title = document.createElement("h2");
  title.textContent = song.title;

  const artist = document.createElement("p");
  artist.className = "card__artist";
  artist.textContent = song.artist;

  const year = document.createElement("p");
  year.className = "card__year";
  year.textContent = String(song.year);

  card.append(img, title, artist, year);
  return card;
}
