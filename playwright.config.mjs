/**
 * Playwright verification viewport configuration for The Wok.
 * Covers all five mandated responsive profiles without requiring extra packages during Phase 1.
 */
export const VIEWPORT_PROFILES = {
  desktop: {
    name: 'desktop-1600',
    viewport: { width: 1600, height: 900 },
    hasTouch: false,
    isMobile: false,
    deviceScaleFactor: 1,
  },
  mobile: {
    name: 'mobile-390-touch',
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
    deviceScaleFactor: 2,
  },
  smallMobile: {
    name: 'small-mobile-320',
    viewport: { width: 320, height: 667 },
    hasTouch: true,
    isMobile: true,
    deviceScaleFactor: 2,
  },
  tablet: {
    name: 'tablet-768',
    viewport: { width: 768, height: 1024 },
    hasTouch: true,
    isMobile: false,
    deviceScaleFactor: 2,
  },
  largeDesktop: {
    name: 'large-desktop-1920',
    viewport: { width: 1920, height: 1080 },
    hasTouch: false,
    isMobile: false,
    deviceScaleFactor: 1,
  },
};

const playwrightConfig = {
  testDir: './tests/e2e',
  fullyParallel: true,
  retries: 0,
  use: {
    baseURL: process.env.PLAYWRIGHT_BASE_URL || 'http://localhost:3000',
    trace: 'on-first-retry',
  },
  projects: Object.values(VIEWPORT_PROFILES).map((profile) => ({
    name: profile.name,
    use: {
      browserName: 'chromium',
      viewport: profile.viewport,
      hasTouch: profile.hasTouch,
      isMobile: profile.isMobile,
      deviceScaleFactor: profile.deviceScaleFactor,
    },
  })),
};

export default playwrightConfig;
