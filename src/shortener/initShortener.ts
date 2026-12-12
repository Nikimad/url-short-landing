import { shortenUrl } from "./shortenUrl";
import { createShortening } from "./createShortening";

const shortenerForm = document.querySelector<HTMLFormElement>("#shortener")!;
const shortenerFormError =
  shortenerForm.querySelector<HTMLParagraphElement>(".error")!;
const shortenerFormInput =
  shortenerForm.querySelector<HTMLInputElement>(".input")!;
const shorteningsList =
  document.querySelector<HTMLUListElement>("#shortenings")!;

export function initShortener() {
  shortenerForm.addEventListener("submit", async (e: Event) => {
    e.preventDefault();
    shortenerFormError.textContent = "";

    const formData = new FormData(e.target as HTMLFormElement);
    const url = formData.get("url")?.toString() || "";
    const data = await shortenUrl(url);

    if ("error" in data) {
      shortenerFormError.textContent = data.error;
      return;
    }

    const shortening = createShortening(data);
    shorteningsList.append(shortening);

    shortenerForm.reset();
  });

  shortenerFormInput.addEventListener("input", () => {
    shortenerFormError.textContent = "";
  });
}
