import { ASSETS } from "../constants/assets";
import type { IntegrationApp } from "../types";

/** Integration hub copy and 5×3 grid placements (matches Figma) */
export const integrationsContent = {
  headline: "Works With Your Favourite Tools",
  subtext: "Connect Mega HCM with your favourite platforms",
};

/** Ten partner logos arranged around the center hub */
export const integrationApps: IntegrationApp[] = [
  { name: "Partner 1", icon: ASSETS.logos[0], col: 1, row: 1 },
  { name: "Partner 2", icon: ASSETS.logos[1], col: 1, row: 2 },
  { name: "Partner 3", icon: ASSETS.logos[2], col: 2, row: 2 },
  { name: "Partner 4", icon: ASSETS.logos[3], col: 1, row: 3 },
  { name: "Partner 5", icon: ASSETS.logos[4], col: 2, row: 3 },
  { name: "Partner 6", icon: ASSETS.logos[5], col: 3, row: 3 },
  { name: "Partner 7", icon: ASSETS.logos[6], col: 4, row: 3 },
  { name: "Partner 8", icon: ASSETS.logos[7], col: 5, row: 3 },
  { name: "Partner 9", icon: ASSETS.logos[8], col: 5, row: 2 },
  { name: "Partner 10", icon: ASSETS.logos[9], col: 5, row: 1 },
];

/** Center hub sits at column 3, row 2 */
export const INTEGRATION_HUB = { col: 3, row: 2 } as const;
