export const pollingIntervalMs = 1000 * 60;

export const shortPollingIntervalMs = pollingIntervalMs / 4;

export const prefetchToketTimeMs = 10 * 1000;

export const recentTransactionsAmount = 50;

export const showIntroModalDelayMs = 10 * 1000;

export const tablePageSize = 10;

export const dividentTokenPrice = 0.038;

export const tokenLaunchPrice = 0.06;

export const maxUsdAmountInputValue = 999999;

export const maxTokensAmountInputValue = 99999999;

export const accessTokenCookieName = "betski_accessToken";

export const oauthIdentityTokenCookieKey = "privy-id-token";

export const solanaAddressLength = { min: 20, max: 120 };

export const sortOptions = {
  asc: "Ascending",
  desc: "Descending",
} as const;

export const userRoles = { admin: "admin", user: "user" } as const;

export const orderWarningThresholdSec = 300;
