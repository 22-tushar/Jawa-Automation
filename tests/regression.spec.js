import { test, expect } from '@playwright/test';

import { HomePage } from '../pages/homePage.js';
import { LandingPage } from '../pages/LandingPage.js';
import { PLP } from '../pages/PLP.js';
import { JawaPDP } from '../pages/JawaPDP.js';
import { YezdiPDP } from '../pages/YezdiPDP.js';

test.describe.configure({ mode: 'default' });

// =====================================================
// 1. HOMEPAGE
// =====================================================

test.describe('01 Homepage', () => {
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

// =====================================================
// 2. LANDING PAGES — JAWA FIRST, THEN YEZDI
// =====================================================

test.describe('02 Jawa Landing Page', () => {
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

test.describe('03 Yezdi Landing Page', () => {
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

// =====================================================
// 3. MOTORCYCLES PLP
// =====================================================

test.describe('04 Motorcycles PLP', () => {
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

// =====================================================
// 4. JAWA PDPs
// =====================================================

const jawaBikes = [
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
      'All Stars Mystic Copper',
    ],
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
      'All Stars Red',
    ],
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
      'All Stars Black',
    ],
  },
  {
    name: 'Jawa 350',
    handle: 'jawa-350-legacy-edition',
    featureCount: 6,
    specificationCount: 6,
    colours: [
      'Chrome Maroon',
      'Mystic Orange - Jawa 350',
      'Chrome Black',
    ],
  },
  {
    name: 'Jawa Perak',
    handle: 'jawa-perak',
    featureCount: 4,
    specificationCount: 6,
    colours: [
      'Stealth Matte Black & Matte Grey',
    ],
  },
];

test.describe('05 Jawa PDPs', () => {
  for (const bike of jawaBikes) {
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
});

// =====================================================
// 5. YEZDI PDPs
// =====================================================

const yezdiBikes = [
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
      'Smoke grey',
    ],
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
      'Desert Khaki',
    ],
  },
  {
    name: 'Yezdi Adventure Tubeless',
    heading: 'Yezdi Adventure',
    handle: 'yezdi-adventure-tubeless',
    featureCount: 8,
    colours: [
      'Yellow Falcon Tubeless',
      'Glacier White Tubeless',
      'Tornado Black Tubeless',
    ],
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
      'Rally Blue',
    ],
  },
];

test.describe('06 Yezdi PDPs', () => {
  for (const bike of yezdiBikes) {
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
});