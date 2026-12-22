import { expect } from '@playwright/test';

export class YezdiPDP {
  constructor(page, bike) {
    this.page = page;
    this.bike = bike;

    // Standard feature carousel
    this.features = page.locator(
      'main carousel-component[data-autoplay]'
    );

    this.featureSlides = this.features.locator(
      '.splide__slide:not(.splide__slide--clone)'
    );

    this.activeFeature = this.features.locator(
      '.splide__slide.is-active:not(.splide__slide--clone)'
    );

    this.featureNext = this.features.getByRole('button', {
      name: 'Next slide',
      exact: true
    });

    // Scrambler has a different feature slider
    this.scramblerFeatures = page.locator(
      'main .ccs-section--slider'
    );

    this.scramblerTrack = this.scramblerFeatures.locator(
      '.ccs-wrapper'
    );

    this.scramblerNext = this.scramblerFeatures.locator(
      '.ccs-next'
    );

    // Product navigation
    this.detailsLink = page.locator(
      'a.navigator-link[href="#360-view-section-v2"]'
    );

    this.specificationsLink = page.locator(
      'a.navigator-link[href="#detailed-specifications"]'
    );

    this.onRoadLink = page.locator(
      'a.navigator-link[data-open-modal="on-road-price"]'
    );

    // Bike and main colour panel
    this.product = page.locator(
      '[id="360-view-section-v2"]'
    );

    this.productHeading = this.product.locator(
      '.p360__heading'
    );

    this.colourPanel = this.product.locator('.p360__panel');

    this.mainSwatches = this.colourPanel.locator(
      '.p360__swatch'
    );

    this.selectedColour = this.colourPanel.locator(
      '.p360__panel-selected-color'
    );

    this.bikeViewer = this.product.locator('.cloudimage-360');

    // Sticky booking bar
    this.sticky = page.getByRole('region', {
      name: 'Booking',
      exact: true
    });

    this.stickySwatches = this.sticky.locator(
      '.p360-sticky__swatch'
    );

    this.stateButton = this.sticky.getByRole('button', {
      name: 'Select state',
      exact: true
    });

    this.stickyBookButton = this.sticky.locator(
      '.p360-sticky__cta'
    );

    // Specifications
    this.specifications = page.locator(
      '#detailed-specifications'
    );

    this.specificationTabs = this.specifications.locator(
      '.cfs-tab'
    );

    this.specificationToggle = this.specifications.locator(
      '.cfs-toggle-btn'
    );

    // The website uses this same modal ID for Yezdi
    this.onRoadPopup = page.locator('#jawa-on-road-modal');

    this.onRoadPrice = this.onRoadPopup.locator(
      '[data-jorm="hero-price"]'
    );

    this.closeOnRoad = this.onRoadPopup.getByRole('button', {
      name: 'Close on-road price',
      exact: true
    });

    this.onRoadBookButton = this.onRoadPopup.locator(
      '[data-jorm="book"]'
    );

    // Booking popup: visibility checks only
    this.bookingPopup = page.locator('#book-test-ride-popup');

    this.closeBooking = this.bookingPopup.getByRole('button', {
      name: 'Close modal',
      exact: true
    });

    this.fullName = this.bookingPopup.locator('#fullName');
    this.email = this.bookingPopup.locator('#email');
    this.mobile = this.bookingPopup.locator('#mobile');
  }

  async goto() {
    await this.page.goto(
      'https://www.jawayezdimotorcycles.com/products/' +
        this.bike.handle,
      { waitUntil: 'domcontentloaded' }
    );

    await expect(this.productHeading).toHaveText(
      this.bike.heading
    );

    await expect(this.mainSwatches).toHaveCount(
      this.bike.colours.length
    );

    if (this.bike.handle === 'yezdi-scrambler') {
      await expect(this.scramblerFeatures).toBeVisible();
    } else {
      await expect(this.features).toHaveClass(
        /is-initialized/
      );
    }
  }

  // Read Scrambler's horizontal slider position
  async scramblerPosition() {
    return this.scramblerTrack.evaluate(
      element => element.scrollLeft
    );
  }

  // PDP1: Feature autoplay
  async verifyFeatureAutoslide() {
    if (this.bike.handle === 'yezdi-scrambler') {
      await this.scramblerFeatures.scrollIntoViewIfNeeded();
      await this.page.mouse.move(0, 0);

      await expect(
        this.scramblerFeatures.locator('.ccs-card')
      ).toHaveCount(7);

      const firstPosition = await this.scramblerPosition();

      await expect.poll(
        () => this.scramblerPosition(),
        {
          message: 'Scrambler features should move automatically',
          timeout: 15000
        }
      ).not.toBe(firstPosition);

      return;
    }

    await this.features.scrollIntoViewIfNeeded();
    await this.page.mouse.move(0, 0);

    await expect(this.featureSlides).toHaveCount(
      this.bike.featureCount
    );

    await expect(this.activeFeature).toHaveCount(1);

    const firstSlide = await this.activeFeature.getAttribute(
      'aria-label'
    );

    expect(firstSlide).toMatch(/^\d+ of \d+$/);

    await expect(this.activeFeature).not.toHaveAttribute(
      'aria-label',
      firstSlide,
      { timeout: 15000 }
    );
  }

  // PDP2: Desktop manual slider
  async verifyFeatureManualSlide() {
    if (this.bike.handle === 'yezdi-scrambler') {
      await this.scramblerFeatures.scrollIntoViewIfNeeded();

      const firstPosition = await this.scramblerPosition();

      await expect(this.scramblerNext).toBeVisible();
      await this.scramblerNext.click();

      await expect.poll(
        () => this.scramblerPosition(),
        { timeout: 2000 }
      ).toBeGreaterThan(firstPosition);

      return;
    }

    await this.features.scrollIntoViewIfNeeded();
    await this.features.hover();

    await expect(this.activeFeature).toHaveCount(1);

    const currentSlide = await this.activeFeature.getAttribute(
      'aria-label'
    );

    const numbers = currentSlide.split(' of ');
    const position = Number(numbers[0]);
    const total = Number(numbers[1]);

    let nextPosition = position + 1;

    if (nextPosition > total) {
      nextPosition = 1;
    }

    await expect(this.featureNext).toBeVisible();
    await this.featureNext.click();

    await expect(this.activeFeature).toHaveAttribute(
      'aria-label',
      nextPosition + ' of ' + total,
      { timeout: 2000 }
    );
  }

  async showSticky() {
    await this.specificationsLink.click();

    await expect(this.sticky).toHaveClass(/is-visible/);
    await expect(this.sticky).toBeInViewport();
  }

  async selectHaryana() {
    // Scrolling to the specifications can close the menu while it opens.
    await expect(async () => {
      if (await this.stateButton.getAttribute('aria-expanded') !== 'true') {
        await this.stateButton.click();
      }
      await expect(this.stateButton).toHaveAttribute('aria-expanded', 'true', {
        timeout: 1000
      });
    }).toPass({ timeout: 10000 });

    await this.sticky.getByRole('option', {
      name: 'Haryana',
      exact: true
    }).click();

    await expect(
      this.stateButton.locator('.p360-state-trigger__label')
    ).toHaveText('Haryana');
  }

  // PDP3: Navigation, on-road popup and Book Test Ride link
  async verifyProductNavigation() {
    await this.detailsLink.click();

    await expect(this.detailsLink).toHaveClass(/\bactive\b/);
    await expect(this.productHeading).toBeInViewport();

    await this.specificationsLink.click();

    await expect(this.specificationsLink).toHaveClass(
      /\bactive\b/
    );

    await expect(
      this.specifications.locator('.cfs-section-heading')
    ).toBeInViewport();

    await this.onRoadLink.click();

    await expect(this.onRoadPopup).toBeVisible();

    await expect(
      this.onRoadPopup.getByRole('heading', {
        name: 'On-Road Price',
        exact: true
      })
    ).toBeVisible();

    await this.onRoadBookButton.click();

    await expect(this.page).toHaveURL(
      /^https:\/\/www\.jawayezdimotorcycles\.com\/pages\/book-a-test-ride(\?|$)/
    );

    await expect(this.page.locator('main')).toBeVisible();
  }

  // PDP4: Every main colour swatch
  async verifyBikeColourSwatches() {
    await this.detailsLink.click();

    await expect(this.mainSwatches).toHaveCount(
      this.bike.colours.length
    );

    for (let i = 0; i < this.bike.colours.length; i++) {
      const colour = this.bike.colours[i];

      const swatch = this.colourPanel.getByRole('button', {
        name: colour,
        exact: true
      });

      await swatch.click();

      await expect(swatch).toHaveAttribute(
        'aria-pressed',
        'true'
      );

      await expect(this.selectedColour).toHaveText(colour);

      await expect(
        this.colourPanel.locator(
          '.p360__swatch[aria-pressed="true"]'
        )
      ).toHaveCount(1);

      await expect(
        this.sticky.getByRole('button', {
          name: colour,
          exact: true
        })
      ).toHaveAttribute('aria-pressed', 'true');

      await expect(this.bikeViewer).toHaveClass(/\bloaded\b/);
    }
  }

  // PDP5: Sticky colours, state and booking popup
  async verifyStickyFunctionality() {
    await this.showSticky();

    await expect(this.sticky).toHaveCSS('position', 'fixed');

    await expect(this.stickySwatches).toHaveCount(
      this.bike.colours.length
    );

    for (let i = 0; i < this.bike.colours.length; i++) {
      const colour = this.bike.colours[i];

      const swatch = this.sticky.getByRole('button', {
        name: colour,
        exact: true
      });

      await swatch.click();

      await expect(swatch).toHaveAttribute(
        'aria-pressed',
        'true'
      );

      await expect(this.selectedColour).toHaveText(colour);

      await expect(
        this.sticky.locator(
          '.p360-sticky__swatch[aria-pressed="true"]'
        )
      ).toHaveCount(1);
    }

    await this.selectHaryana();
    await expect(this.sticky).toBeInViewport();

    await this.stickyBookButton.click();

    await expect(this.bookingPopup).toBeVisible();

    await expect(this.bookingPopup).toHaveAttribute(
      'aria-hidden',
      'false'
    );

    await expect(this.fullName).toBeVisible();
    await expect(this.email).toBeVisible();
    await expect(this.mobile).toBeVisible();

    await this.closeBooking.click();
    await expect(this.bookingPopup).toBeHidden();
  }

  // PDP6: Every detailed specification tab
  async verifySpecificationTabs() {
    await this.specificationsLink.click();

    if (await this.specificationToggle.isVisible()) {
      const state = await this.specificationToggle.getAttribute(
        'data-state'
      );

      if (state !== 'open') {
        await this.specificationToggle.click();
      }
    }

    await expect(this.specificationTabs).toHaveCount(6);

    for (let i = 0; i < 6; i++) {
      const tab = this.specificationTabs.nth(i);

      const panelId = await tab.getAttribute('data-tab');
      expect(panelId, 'Specification tab destination').toBeTruthy();

      await tab.click();
      await expect(tab).toHaveClass(/\bactive\b/);

      const panel = this.specifications.locator(
        `[id="${panelId}"]`
      );

      await expect(panel).toBeVisible();
      await expect(panel).toHaveClass(/\bactive\b/);

      await expect(panel.locator('li').first()).toBeVisible();
      await expect(panel.locator('strong').first()).not.toBeEmpty();

      await expect(
        this.specifications.locator('.cfs-tab-content.active')
      ).toHaveCount(1);
    }
  }

  // PDP7: Haryana in the on-road popup
  async verifyHaryanaOnRoadPrice() {
    await this.showSticky();
    await this.selectHaryana();

    await this.onRoadLink.click();
    await expect(this.onRoadPopup).toBeVisible();

    await expect(
      this.onRoadPopup.locator('[data-jorm="state"]')
    ).toHaveText('Haryana');

    await expect(
      this.onRoadPopup.locator('[data-jorm="hero-state"]')
    ).toHaveText('Haryana');

    await expect(
      this.onRoadPopup.locator('[data-jorm="model"]')
    ).toContainText(this.bike.heading);

    await expect(this.onRoadPrice).toContainText('₹');

    await this.closeOnRoad.click();
    await expect(this.onRoadPopup).toBeHidden();
  }
}