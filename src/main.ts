// @ts-expect-error CSS files are handled by the bundler.
import "./styles.css";
import { fetchSongs } from "./api";
import { createCard } from "./components/card";
import { createPagination } from "./components/pagination";

const catalog = document.querySelector<HTMLElement>("#catalog")!;
const paginationNav = document.querySelector<HTMLElement>("#pagination")!;
const status = document.querySelector<HTMLElement>("#status")!;

function setStatus(message: string) {
  status.textContent = message;
  status.hidden = message === "";
}

async function render(page: number) {
  setStatus("Cargando...");
  try {
    const { songs, hasNext } = await fetchSongs(page);
    catalog.replaceChildren(...songs.map(createCard));
    paginationNav.replaceChildren(createPagination(page, hasNext, render));
    setStatus("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  } catch (error) {
    setStatus(error instanceof Error ? error.message : "Error inesperado");
  }
}

render(1);
