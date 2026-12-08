// Copyright (C) 2026 Tilton Labs, LLC. SPDX-License-Identifier: GPL-3.0-only
import { clearUsptoCookies } from "./clear-cookies.mjs";

const button = document.querySelector("#clear");
const status = document.querySelector("#status");

button.addEventListener("click", async () => {
  button.disabled = true;
  status.textContent = "Clearing cookies… Keep this window open.";

  try {
    const result = await clearUsptoCookies(chrome.cookies);
    if (result.remaining === 0) {
      status.textContent = `Done. Found ${result.before} USPTO cookie${result.before === 1 ? "" : "s"}; none remain.`;
    } else {
      status.textContent = `Found ${result.before} USPTO cookie${result.before === 1 ? "" : "s"}; ${result.remaining} still remain${result.remaining === 1 ? "s" : ""}. Close USPTO tabs and try again.`;
    }
  } catch {
    status.textContent = "Could not check or clear cookies. Please try again.";
  } finally {
    button.disabled = false;
  }
});
