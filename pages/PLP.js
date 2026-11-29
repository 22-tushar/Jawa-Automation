import { expect } from '@playwright/test';

export class PLP {
  constructor(page) {
    this.page = page;

    // Family tabs
    this.familyTabs = page.getByRole('group', {
      name: 'Filter by family',
      exact: true
    });

    this.allTab = this.familyTabs.getByRole('button', {
      name: 'All 8',
      exact: true
    });

    this.jawaTab = this.familyTabs.getByRole('button', {
      name: 'Jawa 5',
      exact: true
    });

    this.yezdiTab = this.familyTabs.getByRole('button', {
      name: 'Yezdi 3',
      exact: true
    });

    // Bike cards
    this.cards = page.locator('main article[data-rs-band]');
    this.visibleCards = page.locator(
      'main article[data-rs-band]:visible'
    );

    this.jawaCards = page.locator(
      'main article[data-rs-band][data-family="jawa"]'
    );

    this.yezdiCards = page.locator(
      'main article[data-rs-band][data-family="yezdi"]'
    );

    this.ogCard = this.cards.filter({
      has: page.getByRole('heading', {
        name: 'Jawa All Stars 42 OG',
        exact: true
      })
    });

    this.bobberCard = this.cards.filter({
      has: page.getByRole('heading', {
        name: 'Jawa All Stars 42 Bobber',
        exact: true
      })
    });

    this.adventureCard = this.cards.filter({
      has: page.getByRole('heading', {
        name: 'Yezdi Adventure',
        exact: true
      })
    });

    // Adventure wheels
    this.spokeButton = this.adventureCard.getByRole('button', {
      name: 'Spoke',
      exact: true
    });

    this.tubelessButton = this.adventureCard.getByRole('button', {
      name: 'Tubeless',
      exact: true
    });

    // Compare
    this.compareButton = page.getByRole('button', {
      name: 'Compare models',
      exact: true
    });

    this.compareTable = page.locator('.rs__cmp-table');
    this.compareNames = this.compareTable.locator(
      '.rs__cmp-head-name'
    );
  }

  async goto() {
    await this.page.goto(
      'https://www.jawayezdimotorcycles.com/collections/all-motorcycles',
      { waitUntil: 'domcontentloaded' }
    );

    await expect(this.allTab).toBeVisible();
    await expect(this.cards).toHaveCount(8);
  }

  // PLP1: All eight bikes
  async verifyAllBikes() {
    await this.allTab.click();
    await expect(this.allTab).toHaveAttribute('aria-pressed', 'true');

    const expectedNames = [
      'Jawa All Stars 42 OG',
      'Jawa All Stars 42 Bobber',
      'Jawa All Stars 42 FJ',
      'Jawa 350',
      'Jawa Perak',
      'Yezdi Roadster',
      'Yezdi Adventure',
      'Yezdi Scrambler'
    ];

    await expect(this.visibleCards).toHaveCount(8);

    await expect(
      this.visibleCards.locator('.rs__name')
    ).toHaveText(expectedNames);

    for (let i = 0; i < expectedNames.length; i++) {
      await this.visibleCards.nth(i).scrollIntoViewIfNeeded();

      await expect(
        this.visibleCards.nth(i).getByRole('heading', {
          name: expectedNames[i],
          exact: true
        })
      ).toBeVisible();
    }
  }

  // PLP2: Verify all five Jawa bikes
async verifyJawaBikes() {
  await this.jawaTab.click();

  await expect(this.jawaTab).toHaveAttribute(
    'aria-pressed',
    'true'
  );

  const expectedNames = [
    'Jawa All Stars 42 OG',
    'Jawa All Stars 42 Bobber',
    'Jawa All Stars 42 FJ',
    'Jawa 350',
    'Jawa Perak'
  ];

  await expect(this.visibleCards).toHaveCount(5);

  await expect(
    this.visibleCards.locator('.rs__name')
  ).toHaveText(expectedNames);

  for (let i = 0; i < expectedNames.length; i++) {
    const card = this.visibleCards.nth(i);

    await card.scrollIntoViewIfNeeded();

    await expect(
      card.getByRole('heading', {
        name: expectedNames[i],
        exact: true
      })
    ).toBeVisible();
  }

  for (let i = 0; i < 3; i++) {
    await expect(this.yezdiCards.nth(i)).toBeHidden();
  }
}
  // PLP3: Yezdi bikes and Adventure wheel options
  async verifyYezdiBikes() {
    await this.yezdiTab.click();
    await expect(this.yezdiTab).toHaveAttribute('aria-pressed', 'true');

    const expectedNames = [
      'Yezdi Roadster',
      'Yezdi Adventure',
      'Yezdi Scrambler'
    ];

    await expect(this.visibleCards).toHaveCount(3);

    await expect(
      this.visibleCards.locator('.rs__name')
    ).toHaveText(expectedNames);

    for (let i = 0; i < expectedNames.length; i++) {
      await this.visibleCards.nth(i).scrollIntoViewIfNeeded();

      await expect(
        this.visibleCards.nth(i).getByRole('heading', {
          name: expectedNames[i],
          exact: true
        })
      ).toBeVisible();
    }

    await this.adventureCard.scrollIntoViewIfNeeded();

    // Spoke configuration
    await this.spokeButton.click();

    await expect(this.spokeButton).toHaveAttribute(
      'aria-pressed',
      'true'
    );

    await expect(
      this.adventureCard.locator('[data-rs-swatches] button')
    ).toHaveCount(4);

    await expect(
      this.adventureCard.locator('[data-rs-variant-name]')
    ).toHaveText('Nebula Blue White');

    await expect(
      this.adventureCard.getByRole('link', {
        name: 'Explore',
        exact: true
      })
    ).toHaveAttribute(
      'href',
      /^\/products\/yezdi-adventure(\?|$)/
    );

    // Tubeless configuration
    await this.tubelessButton.click();

    await expect(this.tubelessButton).toHaveAttribute(
      'aria-pressed',
      'true'
    );

    await expect(this.spokeButton).toHaveAttribute(
      'aria-pressed',
      'false'
    );

    const tubelessColours = [
      'Yellow Falcon Tubeless',
      'Glacier White Tubeless',
      'Tornado Black Tubeless'
    ];

    await expect(
      this.adventureCard.locator('[data-rs-swatches] button')
    ).toHaveCount(3);

    for (let i = 0; i < tubelessColours.length; i++) {
      await expect(
        this.adventureCard.getByRole('button', {
          name: tubelessColours[i],
          exact: true
        })
      ).toBeVisible();
    }

    await expect(
      this.adventureCard.locator('[data-rs-variant-name]')
    ).toHaveText('Yellow Falcon Tubeless');

    await expect(
      this.adventureCard.locator('[data-rs-stage-img]')
    ).toHaveAttribute(
      'alt',
      'Yezdi Adventure — Yellow Falcon Tubeless'
    );

    await expect(
      this.adventureCard.getByRole('link', {
        name: 'Explore',
        exact: true
      })
    ).toHaveAttribute(
      'href',
      /^\/products\/yezdi-adventure-tubeless(\?|$)/
    );

    // Switch back to Spoke
    await this.spokeButton.click();

    await expect(this.spokeButton).toHaveAttribute(
      'aria-pressed',
      'true'
    );

    await expect(
      this.adventureCard.locator('[data-rs-variant-name]')
    ).toHaveText('Nebula Blue White');

    await expect(
      this.adventureCard.locator('[data-rs-swatches] button')
    ).toHaveCount(4);
  }

  // PLP4: Colour swatches on two bikes
  async verifyColourSwatches() {
    await this.allTab.click();

    const cards = [
      this.ogCard,
      this.bobberCard
    ];

    const originalColours = [
      'All Stars Battle Green',
      'All Stars Shadow Black'
    ];

    const newColours = [
      'All Stars Nebula Blue',
      'All Stars Silver Knight'
    ];

    const bikeNames = [
      'Jawa All Stars 42 OG',
      'Jawa All Stars 42 Bobber'
    ];

    for (let i = 0; i < cards.length; i++) {
      const card = cards[i];

      await card.scrollIntoViewIfNeeded();

      await card.getByRole('button', {
        name: originalColours[i],
        exact: true
      }).click();

      await expect(
        card.locator('[data-rs-variant-name]')
      ).toHaveText(originalColours[i]);

      const originalImage = await card.locator(
        '[data-rs-stage-img]'
      ).getAttribute('src');

      // Select another colour
      const swatch = card.getByRole('button', {
        name: newColours[i],
        exact: true
      });

      await swatch.click();

      await expect(swatch).toHaveAttribute('aria-pressed', 'true');

      await expect(
        card.getByRole('button', {
          name: originalColours[i],
          exact: true
        })
      ).toHaveAttribute('aria-pressed', 'false');

      await expect(
        card.locator('[data-rs-variant-name]')
      ).toHaveText(newColours[i]);

      await expect(
        card.locator('[data-rs-stage-img]')
      ).toHaveAttribute(
        'alt',
        bikeNames[i] + ' — ' + newColours[i]
      );

      await expect(
        card.locator('[data-rs-stage-img]')
      ).not.toHaveAttribute('src', originalImage);

      // Switch back
      await card.getByRole('button', {
        name: originalColours[i],
        exact: true
      }).click();

      await expect(
        card.locator('[data-rs-variant-name]')
      ).toHaveText(originalColours[i]);

      await expect(
        card.locator('[data-rs-stage-img]')
      ).toHaveAttribute('src', originalImage);
    }
  }

  // PLP5: Price changes on two bikes
  async verifyColourPriceChanges() {
    await this.allTab.click();

    const cards = [
      this.ogCard,
      this.bobberCard
    ];

    // These pairs have different prices.
    const firstColours = [
      'All Stars Battle Green',
      'All Stars Shadow Black'
    ];

    const secondColours = [
      'All Stars Ivory',
      'All Stars Mystic Copper'
    ];

    for (let i = 0; i < cards.length; i++) {
      const card = cards[i];
      const price = card.locator('[data-rs-price-amount]');

      await card.scrollIntoViewIfNeeded();

      await card.getByRole('button', {
        name: firstColours[i],
        exact: true
      }).click();

      await expect(
        card.locator('[data-rs-variant-name]')
      ).toHaveText(firstColours[i]);

      await expect(price).toContainText('Rs.');

      const firstPrice = await price.innerText();

      await card.getByRole('button', {
        name: secondColours[i],
        exact: true
      }).click();

      await expect(
        card.locator('[data-rs-variant-name]')
      ).toHaveText(secondColours[i]);

      await expect(price).toContainText('Rs.');
      await expect(price).not.toHaveText(firstPrice);

      // Original colour should restore its original price.
      await card.getByRole('button', {
        name: firstColours[i],
        exact: true
      }).click();

      await expect(
        card.locator('[data-rs-variant-name]')
      ).toHaveText(firstColours[i]);

      await expect(price).toHaveText(firstPrice);
    }
  }

  // PLP6: Book now and Explore for Jawa 42 OG
  async verifyBookAndExplore() {
    await this.allTab.click();

    await this.ogCard.getByRole('link', {
      name: 'Book now',
      exact: true
    }).click();

    await expect(this.page).toHaveURL(
      /^https:\/\/www\.jawayezdimotorcycles\.com\/pages\/book-a-test-ride(\?|$)/
    );

    await expect(this.page.locator('main')).toBeVisible();

    await this.goto();
    await this.allTab.click();

    await this.ogCard.getByRole('link', {
      name: 'Explore',
      exact: true
    }).click();

    await expect(this.page).toHaveURL(
      /^https:\/\/www\.jawayezdimotorcycles\.com\/products\/jawa-42(\?|$)/
    );

    await expect(this.page.locator('main')).toBeVisible();
  }

  // PLP7: Select three bikes and verify comparison
  async verifyThreeBikeCompare() {
    await this.allTab.click();

    const names = [
      'Jawa All Stars 42 OG',
      'Jawa All Stars 42 Bobber',
      'Jawa All Stars 42 FJ'
    ];

    for (let i = 0; i < names.length; i++) {
      const card = this.cards.filter({
        has: this.page.getByRole('heading', {
          name: names[i],
          exact: true
        })
      });

      const compare = card.locator('[data-rs-compare]');

      await compare.click();
      await expect(compare).toHaveAttribute('aria-pressed', 'true');

      // Confirm this bike appears in the compare tray.
      await expect(
      this.page.getByRole('button', {
      name: 'Remove ' + names[i] + ' from compare',
      exact: true }))
      .toBeVisible();

// Confirm the number of selected bikes.
await expect(
  this.cards.locator('[data-rs-compare][aria-pressed="true"]')
).toHaveCount(i + 1);
    }

    await expect(this.compareButton).toBeEnabled();
    await this.compareButton.click();

    await expect(this.compareTable).toBeVisible();
    await expect(this.compareNames).toHaveText(names);

    // Check specification values for all three bikes.
    await expect(
      this.compareTable.getByRole('row')
        .filter({ hasText: 'Displacement' })
        .getByRole('cell')
    ).toHaveText([
      '294.7cc',
      '334cc',
      '334cc'
    ]);

    await expect(
      this.compareTable.getByRole('row')
        .filter({ hasText: 'Max power' })
        .getByRole('cell')
    ).toHaveText([
      '27.3bhp',
      '29.9bhp',
      '29.17bhp'
    ]);

    await expect(
      this.compareTable.getByRole('row')
        .filter({ hasText: 'Kerb weight' })
        .getByRole('cell')
    ).toHaveText([
      '175kg',
      '177kg',
      '184kg'
    ]);

    const prices = this.compareTable.getByRole('row')
      .filter({ hasText: 'Starting at' })
      .getByRole('cell');

    await expect(prices).toHaveCount(3);

    for (let i = 0; i < names.length; i++) {
      const card = this.cards.filter({
        has: this.page.getByRole('heading', {
          name: names[i],
          exact: true
        })
      });

      const cardPrice = await card.locator(
        '[data-rs-price-amount]'
      ).innerText();

      await expect(prices.nth(i)).toHaveText(cardPrice);
    }
  }
}