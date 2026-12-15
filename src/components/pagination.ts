export function createPagination(
  page: number,
  hasNext: boolean,
  onChange: (page: number) => void,
): DocumentFragment {
  const fragment = document.createDocumentFragment();

  const makeButton = (label: string, target: number, disabled: boolean) => {
    const btn = document.createElement("button");
    btn.textContent = label;
    btn.disabled = disabled;
    btn.addEventListener("click", () => onChange(target));
    return btn;
  };

  const info = document.createElement("span");
  info.textContent = `Página ${page}`;

  fragment.append(
    makeButton("Anterior", page - 1, page <= 1),
    info,
    makeButton("Siguiente", page + 1, !hasNext),
  );
  return fragment;
}
