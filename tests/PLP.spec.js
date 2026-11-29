import { test } from '@playwright/test';
import { PLP } from '../pages/PLP.js';

test.describe('Motorcycles PLP', () => {
  let plp;

  test.beforeEach(async ({ page }) => {
    plp = new PLP(page);
    await plp.goto();
  });

  test('@all PLP1 Verify all eight bikes by name', async () => {
    await plp.verifyAllBikes();
  });

  test('@all PLP2 Verify all five Jawa bikes', async () => {
    await plp.verifyJawaBikes();
  });

  test('@all PLP3 Verify Yezdi bikes and Adventure wheel options', async () => {
    await plp.verifyYezdiBikes();
  });

  test('@all PLP4 Verify colour swatches on two bikes', async () => {
    await plp.verifyColourSwatches();
  });

  test('@all PLP5 Verify colour price changes on two bikes', async () => {
    await plp.verifyColourPriceChanges();
  });

  test('@all PLP6 Verify Book now and Explore redirections', async () => {
    test.setTimeout(120000);

    await plp.verifyBookAndExplore();
  });

  test('@all PLP7 Verify three-bike comparison', async () => {
    await plp.verifyThreeBikeCompare();
  });
});