import { ASSETS } from "../constants/assets";
import type { IntegrationApp } from "../types";

/** Integration hub apps with grid positions (percent) */
export const integrationsContent = {
  headline: "Works With Your Favourite Tools",
  subtext: "Connect Mega HCM with your favorite platforms",
};

export const integrationApps: IntegrationApp[] = [
  { name: "App 1", icon: ASSETS.logos[0], position: { x: 50, y: 8 } },
  { name: "App 2", icon: ASSETS.logos[1], position: { x: 82, y: 22 } },
  { name: "App 3", icon: ASSETS.logos[2], position: { x: 92, y: 50 } },
  { name: "App 4", icon: ASSETS.logos[3], position: { x: 82, y: 78 } },
  { name: "App 5", icon: ASSETS.logos[4], position: { x: 50, y: 92 } },
  { name: "App 6", icon: ASSETS.logos[5], position: { x: 18, y: 78 } },
  { name: "App 7", icon: ASSETS.logos[6], position: { x: 8, y: 50 } },
  { name: "App 8", icon: ASSETS.logos[7], position: { x: 18, y: 22 } },
  { name: "App 9", icon: ASSETS.logos[8], position: { x: 35, y: 15 } },
  { name: "App 10", icon: ASSETS.logos[9], position: { x: 65, y: 15 } },
];
