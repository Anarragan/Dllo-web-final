import type { Song } from "../types";

export function createCard(song: Song, index = 0): HTMLElement {
  const card = document.createElement("article");
  card.className = "card";
  card.style.setProperty("--i", String(index));

  const cover = document.createElement("div");
  cover.className = "card__cover";

  const img = document.createElement("img");
  img.src = song.image;
  img.alt = `Portada de ${song.title}`;
  img.loading = "lazy";
  cover.append(img);

  const title = document.createElement("h2");
  title.textContent = song.title;
  title.title = song.title;

  const artist = document.createElement("p");
  artist.className = "card__artist";
  artist.textContent = song.artist;

  const year = document.createElement("p");
  year.className = "card__year";
  year.textContent = String(song.year);

  card.append(cover, title, artist, year);
  return card;
}
