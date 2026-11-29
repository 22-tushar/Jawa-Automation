import { test } from '@playwright/test';
import { JawaPDP } from '../pages/JawaPDP.js';

// Bike order: Bobber → FJ → OG → 350 → Perak
const bikes = [
  {
    name: 'Jawa All Stars 42 Bobber',
    handle: 'jawa-42-bobber',
    featureCount: 6,
    specificationCount: 6,
    colours: [
      'All Stars Shadow Black',
      'All Stars Silver Knight',
      'All Stars Black Mirror',
      'All Stars Jasper Red',
      'All Stars Mystic Copper'
    ]
  },
  {
    name: 'Jawa All Stars 42 FJ',
    handle: 'jawa-42-fj',
    featureCount: 6,
    specificationCount: 6,
    colours: [
      'All Stars Chrome',
      'All Stars Matte Black with Black Clad',
      'All Stars Matte Black with Red Clad',
      'All Stars Nebula Blue',
      'All Stars Aurora Green',
      'All Stars Red'
    ]
  },
  {
    name: 'Jawa All Stars 42 OG',
    handle: 'jawa-42',
    featureCount: 7,
    specificationCount: 7,
    colours: [
      'All Stars Battle Green',
      'All Stars Nebula Blue',
      'All Stars Moss Grey',
      'All Stars Ivory',
      'All Stars Black'
    ]
  },
  {
    name: 'Jawa 350',
    handle: 'jawa-350-legacy-edition',
    featureCount: 6,
    specificationCount: 6,
    colours: [
      'Chrome Maroon',
      'Mystic Orange - Jawa 350',
      'Chrome Black'
    ]
  },
  {
    name: 'Jawa Perak',
    handle: 'jawa-perak',
    featureCount: 4,
    specificationCount: 6,
    colours: [
      'Stealth Matte Black & Matte Grey'
    ]
  }
];

// Run tests in declaration order, without parallel execution.
test.describe.configure({ mode: 'default' });

for (const bike of bikes) {
  test.describe(bike.name, () => {
    let pdp;

    test.beforeEach(async ({ page }) => {
      pdp = new JawaPDP(page, bike);
      await pdp.goto();
    });

    test('@all PDP1 Key Features auto slide', async () => {
      await pdp.verifyFeatureAutoslide();
    });

    test('@desktop PDP2 Key Features manual slide', async () => {
      await pdp.verifyFeatureManualSlide();
    });

    test('@all PDP3 Product navigation and on-road popup redirection', async () => {
      test.setTimeout(120000);

      await pdp.verifyProductNavigation();
    });

    test('@all PDP4 Bike colour swatches', async () => {
      test.setTimeout(180000);

      await pdp.verifyBikeColourSwatches();
    });

    test('@all PDP5 Sticky colours state and booking popup', async () => {
      test.setTimeout(180000);

      await pdp.verifyStickyFunctionality();
    });

    test('@all PDP6 Detailed specification tabs', async () => {
      test.setTimeout(120000);

      await pdp.verifySpecificationTabs();
    });

    test('@all PDP7 Haryana on-road price selection', async () => {
      await pdp.verifyHaryanaOnRoadPrice();
    });
  });
}