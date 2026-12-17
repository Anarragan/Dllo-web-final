import "./styles.css";
import { fetchSongs, fetchFeatured } from "./api";
import { createCard } from "./components/card";
import { createPagination } from "./components/pagination";
const catalog = document.querySelector<HTMLElement>("#catalog")!;
const paginationNav = document.querySelector<HTMLElement>("#pagination")!;
const status = document.querySelector<HTMLElement>("#status")!;
const form = document.querySelector<HTMLFormElement>("#search-form")!;
const input = document.querySelector<HTMLInputElement>("#search-input")!;
const trending = document.querySelector<HTMLElement>("#trending")!;
const carousel = document.querySelector<HTMLElement>("#carousel")!;

let currentTerm = "";

function setStatus(message: string) {
  status.textContent = message;
  status.hidden = message === "";
}

async function render(page: number) {
  setStatus("Cargando...");
  try {
    const { songs, hasNext } = await fetchSongs(currentTerm, page);
    catalog.replaceChildren(...songs.map(createCard));
    paginationNav.replaceChildren(
      songs.length ? createPagination(page, hasNext, render) : "",
    );
    setStatus(songs.length ? "" : `Sin resultados para "${currentTerm}"`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  } catch (error) {
    setStatus(error instanceof Error ? error.message : "Error inesperado");
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const term = input.value.trim();
  if (!term) return;
  currentTerm = term;
  trending.hidden = true;
  render(1);
});

async function loadTrending() {
  try {
    const songs = await fetchFeatured();
    carousel.replaceChildren(...songs.map(createCard));
  } catch {
    trending.hidden = true;
    setStatus("Busca una canción o un artista para empezar");
  }
}

document.querySelector<HTMLElement>(".header h1")!.addEventListener("click", () => {
  currentTerm = "";
  input.value = "";
  catalog.replaceChildren();
  paginationNav.replaceChildren();
  trending.hidden = false;
  setStatus("");
  window.scrollTo({ top: 0, behavior: "smooth" });
});

loadTrending();
