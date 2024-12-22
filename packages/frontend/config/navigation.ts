import InstagramIcon from "@/assets/logos/instagram.svg";
import TelegramIcon from "@/assets/logos/telegram.svg";
import TwitterIcon from "@/assets/logos/twitter.svg";
import LinkedInIcon from "@/assets/logos/linkedin.svg";
import DiscordIcon from "@/assets/logos/discord.svg";

export const buyTokenElementId = "buy-token";

export const roiCalculatorElementId = "roi-calculator";

export const routes = {
  login: "/login",
  dashboard: "/dashboard",
  home: "/",
  leaderboard: "/leaderboard",
  profile: "/profile",
  whitepaper: "https://betski.gitbook.io/betski-whitepaper",
  betskiWebsite: "https://betski.com/",
  termsAndConditions: "/terms-and-conditions",
} as const;

export const guestRoutesList = [routes.login] as const;

export const navigation = [
  { name: "Home", route: routes.dashboard },
  { name: "Leaderboard", route: routes.leaderboard },
  { name: "Profile", route: routes.profile },
  {
    name: "ROI calculator",
    route: `${routes.dashboard}?view=${roiCalculatorElementId}#${roiCalculatorElementId}`,
  },
  { name: "Whitepaper", route: routes.whitepaper },
  { name: "Betski website", route: routes.betskiWebsite },
] as const;

export const socials = [
  { name: "Twitter", link: "https://x.com/BetskiCasino", Icon: TwitterIcon },
  { name: "Telegram", link: "https://t.me/betski", Icon: TelegramIcon },
  {
    name: "LinkedIn",
    link: "https://www.linkedin.com/company/betski/",
    Icon: LinkedInIcon,
  },
  {
    name: "Instagram",
    link: "https://www.instagram.com/betskicasino",
    Icon: InstagramIcon,
  },
  {
    name: "Discord",
    link: "https://discord.com/invite/QknvcPBAgZ",
    Icon: DiscordIcon,
  },
] as const;
