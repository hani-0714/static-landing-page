/** Single source of truth — all public asset paths */
export const ASSETS = {
  logo: "/assets/logo/companylogo.svg",
  favicon: "/assets/logo/favicon.svg",
  hero: {
    liveCoaching: "/assets/hero/live-coaching.png",
    smartHiring: "/assets/hero/smart-hiring.png",
    scheduling: "/assets/hero/scheduling.png",
  },
  mockups: {
    laptop: "/assets/mockups/laptop-mockup.png",
    phonesComposite: "/assets/mockups/phones-composite.png",
    mobileLeft: "/assets/mockups/mobile-left.png",
    mobileCenter: "/assets/mockups/mobile-center.png",
    mobileRight: "/assets/mockups/mobile-right.png",
    /** Recruitment dashboard — file is dashboard-attendance.png (1042×694) */
    dashboardMain: "/assets/mockups/dashboard-attendance.png",
    /** Attendance dashboard — file is dashboard-main.png (550×601) */
    dashboardAttendance: "/assets/mockups/dashboard-main.png",
    dashboardFloatLeft1: "/assets/mockups/dashboard-float-left-1.png",
    dashboardFloatLeft2: "/assets/mockups/dashboard-float-left-2.png",
    dashboardFloatRight1: "/assets/mockups/dashboard-float-right-1.png",
    dashboardFloatRight2: "/assets/mockups/dashboard-float-right-2.png",
    dashboardComponent1: "/assets/mockups/dashboard-component-1.png",
    dashboardComponent2: "/assets/mockups/dashboard-component-2.png",
    dashboardComponent3: "/assets/mockups/dashboard-component-3.png",
    logoContainer: "/assets/mockups/logocontainer.png",
  },
  logos: Array.from({ length: 11 }, (_, i) => `/assets/logos/logo${i + 1}.svg`),
  badges: {
    appStore: "/assets/badges/app-store.png",
    googlePlay: "/assets/badges/google-play.png",
  },
  social: {
    instagram: "/assets/social/instagram.svg",
    facebook: "/assets/social/facebook.svg",
    linkedin: "/assets/social/linkedin.svg",
    twitterX: "/assets/social/twitter-x.svg",
    youtube: "/assets/social/youtube.svg",
    tiktok: "/assets/social/tiktok.svg",
  },
  cta: { curvedEdge: "/assets/cta/cta-curved-edge.png" },
} as const;
