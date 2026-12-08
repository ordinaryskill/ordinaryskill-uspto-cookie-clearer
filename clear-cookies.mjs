// Copyright (C) 2026 Tilton Labs, LLC. SPDX-License-Identifier: GPL-3.0-only
const DOMAIN = "uspto.gov";

function isUsptoCookie(cookie) {
  const domain = cookie.domain.replace(/^\./, "").toLowerCase();
  return domain === DOMAIN || domain.endsWith(`.${DOMAIN}`);
}

async function getUsptoCookies(cookiesApi) {
  const stores = await cookiesApi.getAllCookieStores();
  const cookies = await Promise.all(stores.map(({ id }) => cookiesApi.getAll({
    domain: DOMAIN,
    storeId: id,
    // An empty partition key includes both partitioned and ordinary cookies.
    partitionKey: {},
  })));
  return cookies.flat().filter(isUsptoCookie);
}

export async function clearUsptoCookies(cookiesApi) {
  const before = await getUsptoCookies(cookiesApi);

  for (const cookie of before) {
    const details = {
      url: `${cookie.secure ? "https" : "http"}://${cookie.domain.replace(/^\./, "")}${cookie.path}`,
      name: cookie.name,
      storeId: cookie.storeId,
    };
    if (cookie.partitionKey) details.partitionKey = cookie.partitionKey;
    try {
      await cookiesApi.remove(details);
    } catch {
      // Continue clearing other cookies; the final check reports any remaining.
    }
  }

  const remaining = await getUsptoCookies(cookiesApi);
  return { before: before.length, remaining: remaining.length };
}
