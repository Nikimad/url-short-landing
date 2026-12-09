import type { Shortening } from "../types";

const template = document.querySelector<HTMLTemplateElement>(
  "#shortening-template",
)!;

let activeTimeoutId: ReturnType<typeof setTimeout> | null = null;
let activeButton: HTMLButtonElement | null = null;

function resetActiveButton() {
  if (activeTimeoutId) {
    clearTimeout(activeTimeoutId);
    activeTimeoutId = null;
  }

  if (activeButton) {
    activeButton.classList.remove("accent-button_active");
    activeButton.textContent = "Copy";
    activeButton = null;
  }
}

export function createShortening({
  origin_url,
  shorten_url,
}: Shortening): HTMLLIElement {
  const clone = template.content.cloneNode(true) as DocumentFragment;

  const li = clone.querySelector<HTMLLIElement>(".shortening")!;
  const originLink = clone.querySelector<HTMLAnchorElement>(".origin-link")!;
  const shortenLink = clone.querySelector<HTMLAnchorElement>(".shorten-link")!;
  const button = clone.querySelector<HTMLButtonElement>("button")!;

  originLink.href = origin_url;
  originLink.textContent = origin_url;

  shortenLink.href = shorten_url;
  shortenLink.textContent = shorten_url;

  button.addEventListener("click", async () => {
    await navigator.clipboard.writeText(shorten_url);

    resetActiveButton();

    button.textContent = "Copied!";
    button.classList.add("accent-button_active");
    activeButton = button;

    activeTimeoutId = setTimeout(resetActiveButton, 2000);
  });

  return li;
}
