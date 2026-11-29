import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/homePage.js';

test.describe('Jawa Homepage', () => {
  let hp;

  test.beforeEach(async ({ page, isMobile }) => {
    hp = new HomePage(page, isMobile);
    await hp.goto();
  });

  test('@all HP1 Verify logo visibility', async () => {
    await expect(hp.logo).toBeVisible();
  });

  test('@all HP2 Verify all menu redirections', async () => {
    test.setTimeout(900000);

    await hp.verifyAllMegamenuRedirections();
  });

  test('@all HP3 Verify hero banner autoscroll', async () => {
    await hp.verifyHeroAutoscroll();
  });

  test('@all HP4 Verify hero banner manual scroll', async () => {
    await hp.verifyHeroManualScroll();
  });

  test('@all HP5 Verify Most Viewed slider functionality', async () => {
    await hp.verifyMostViewedSlider();
  });

  test('@all HP6 Verify all Most Viewed bike redirections', async () => {
    test.setTimeout(180000);

    await hp.verifyAllBikeRedirections();
  });

  test('@all HP7 Verify all footer redirections', async () => {
    test.setTimeout(600000);

    await hp.verifyAllFooterRedirections();
  });

  test('@all HP8 Verify homepage social icon redirections', async () => {
    test.setTimeout(120000);

    await hp.verifySocialRedirections();
  });

  test('@all HP9 Verify Jawa 350 is the first search result', async () => {
    await hp.searchForJawa350();
  });
});