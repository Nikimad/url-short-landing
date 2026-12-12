import type { Shortening } from "../types";

const shorteningTemplate = document.querySelector<HTMLTemplateElement>(
  "#shortening-template",
)!;

const shorteningsState: {
  activeTimeoutId: ReturnType<typeof setTimeout> | null;
  activeButton: HTMLButtonElement | null;
} = {
  activeTimeoutId: null,
  activeButton: null,
};

export function createShortening({
  origin_url,
  shorten_url,
}: Shortening): HTMLLIElement {
  const clone = shorteningTemplate.content.cloneNode(true) as DocumentFragment;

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
    button.classList.add("cta_active");
    shorteningsState.activeButton = button;

    shorteningsState.activeTimeoutId = setTimeout(resetActiveButton, 2000);
  });

  return li;
}

function resetActiveButton() {
  if (shorteningsState.activeTimeoutId) {
    clearTimeout(shorteningsState.activeTimeoutId);
    shorteningsState.activeTimeoutId = null;
  }

  if (shorteningsState.activeButton) {
    shorteningsState.activeButton.classList.remove("cta_active");
    shorteningsState.activeButton.textContent = "Copy";
    shorteningsState.activeButton = null;
  }
}