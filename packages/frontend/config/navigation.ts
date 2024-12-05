export const routes = {
  login: "/login",
  dashboard: "/dashboard",
  home: "/",
  leaderboard: "/leaderboard",
  profile: "/profile",
  whitepaper: "https://betski.gitbook.io/betski-whitepaper",
  betskiWebsite: "https://betski.com/",
} as const;

export const navigation = [
  { name: "Home", route: routes.dashboard },
  { name: "Leaderboard", route: routes.leaderboard },
  { name: "Profile", route: routes.profile },
  { name: "Whitepaper", route: routes.whitepaper },
  { name: "Betski website", route: routes.betskiWebsite },
] as const;
