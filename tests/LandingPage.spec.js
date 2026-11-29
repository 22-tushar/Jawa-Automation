import { test } from '@playwright/test';
import { LandingPage } from '../pages/LandingPage.js';

test.describe('Jawa Landing Page', () => {
  let landing;

  test.beforeEach(async ({ page, isMobile }) => {
    landing = new LandingPage(page, isMobile);
    await landing.gotoJawa();
  });

  test('@all LP1 Jawa hero banner autoscroll', async () => {
    await landing.verifyHeroAutoscroll();
  });

  test('@all LP2 Jawa hero banner manual scroll', async () => {
    await landing.verifyHeroManualScroll();
  });

  test('@all LP3 Jawa Our history redirection', async () => {
    await landing.verifyHistoryRedirection();
  });

  test('@all LP4 Jawa all bike redirections', async () => {
    test.setTimeout(180000);

    await landing.verifyJawaBikeRedirections();
  });
});

test.describe('Yezdi Landing Page', () => {
  let landing;

  test.beforeEach(async ({ page, isMobile }) => {
    landing = new LandingPage(page, isMobile);
    await landing.gotoYezdi();
  });

  test('@all LP5 Yezdi hero banner autoscroll', async () => {
    await landing.verifyHeroAutoscroll();
  });

  test('@all LP6 Yezdi hero banner manual scroll', async () => {
    await landing.verifyHeroManualScroll();
  });

  test('@all LP7 Yezdi Our history redirection', async () => {
    await landing.verifyHistoryRedirection();
  });

  test('@all LP8 Yezdi all bike redirections', async () => {
    test.setTimeout(180000);

    await landing.verifyYezdiBikeRedirections();
  });
});