import { test } from '@playwright/test';
import { YezdiPDP } from '../pages/YezdiPDP.js';

// All tests for one bike run before the next bike.
const bikes = [
  {
    name: 'Yezdi Roadster',
    heading: 'Yezdi Roadster',
    handle: 'yezdi-roadster',
    featureCount: 7,
    colours: [
      'Shadow Black',
      'Red Wolf',
      'Green Mamba',
      'Shark skin blue',
      'Smoke grey'
    ]
  },
  {
    name: 'Yezdi Adventure Spoke',
    heading: 'Yezdi Adventure',
    handle: 'yezdi-adventure',
    featureCount: 8,
    colours: [
      'Nebula Blue White',
      'Glacier White',
      'Tornado Black',
      'Desert Khaki'
    ]
  },
  {
    name: 'Yezdi Adventure Tubeless',
    heading: 'Yezdi Adventure',
    handle: 'yezdi-adventure-tubeless',
    featureCount: 8,
    colours: [
      'Yellow Falcon Tubeless',
      'Glacier White Tubeless',
      'Tornado Black Tubeless'
    ]
  },
  {
    name: 'Yezdi Scrambler',
    heading: 'Yezdi Scrambler',
    handle: 'yezdi-scrambler',
    featureCount: 7,
    colours: [
      'Grey Panther',
      'Legacy Black',
      'OG Yellow',
      'Rogue Red',
      'Rally Blue'
    ]
  }
];

test.describe.configure({ mode: 'default' });

for (const bike of bikes) {
  test.describe(bike.name, () => {
    let pdp;

    test.beforeEach(async ({ page }) => {
      pdp = new YezdiPDP(page, bike);
      await pdp.goto();
    });

    test('@all PDP1 Key Features auto slide', async () => {
  test.skip(
    bike.handle === 'yezdi-scrambler',
    'Scrambler does not have an automatic feature slider'
  );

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