import { expect } from '@playwright/test';

export class LandingPage {
  constructor(page, isMobile = false) {
    this.page = page;
    this.isMobile = isMobile;

    // Hero banner
    this.hero = page.locator('main videos-carousel-component');

    this.activeHeroSlide = this.hero.locator(
      '.splide__slide.is-active:not(.splide__slide--clone)'
    );

    this.heroNext = this.hero.getByRole('button', {
      name: 'Next slide',
      exact: true
    });

    // History button
    this.historyButton = page.locator('main').getByRole('link', {
      name: /^Our history$/i,
      exact: true
    });

    // Bike links in the landing-page lineup
    this.bikeLinks = page.locator('main a.logo-link');

    // Destination page
    this.main = page.locator('main');
  }

  async gotoJawa() {
    await this.page.goto(
      'https://www.jawayezdimotorcycles.com/pages/jawa',
      { waitUntil: 'domcontentloaded' }
    );

    await expect(this.hero).toBeVisible();
    await expect(this.hero).toHaveClass(/is-initialized/);
  }

  async gotoYezdi() {
    await this.page.goto(
      'https://www.jawayezdimotorcycles.com/pages/yezdi',
      { waitUntil: 'domcontentloaded' }
    );

    await expect(this.hero).toBeVisible();
    await expect(this.hero).toHaveClass(/is-initialized/);
  }

  // Shared hero autoscroll check
  async verifyHeroAutoscroll() {
    await this.hero.scrollIntoViewIfNeeded();

    // Keep the pointer outside the banner.
    await this.page.mouse.move(0, 0);

    await expect(this.activeHeroSlide).toHaveCount(1);

    const firstSlide = await this.activeHeroSlide.getAttribute(
      'aria-label'
    );

    expect(firstSlide).toMatch(/^\d+ of \d+$/);

    await expect(this.activeHeroSlide).not.toHaveAttribute(
      'aria-label',
      firstSlide,
      { timeout: 20000 }
    );
  }

  // Shared hero manual next check
  async verifyHeroManualScroll() {
    await this.hero.scrollIntoViewIfNeeded();

    // Hover pauses autoplay on desktop.
    if (!this.isMobile) {
      await this.hero.hover();
    }

    await expect(this.activeHeroSlide).toHaveCount(1);

    const currentSlide = await this.activeHeroSlide.getAttribute(
      'aria-label'
    );

    // Example: "1 of 4"
    const slideNumbers = currentSlide.split(' of ');
    const position = Number(slideNumbers[0]);
    const total = Number(slideNumbers[1]);

    let nextPosition = position + 1;

    if (nextPosition > total) {
      nextPosition = 1;
    }

    await expect(this.heroNext).toBeVisible();
    await this.heroNext.click();

    await expect(this.activeHeroSlide).toHaveAttribute(
      'aria-label',
      nextPosition + ' of ' + total
    );
  }

  // Shared history redirection check
  async verifyHistoryRedirection() {
    await this.historyButton.scrollIntoViewIfNeeded();
    await expect(this.historyButton).toBeVisible();
    await this.historyButton.click();

    await expect(this.page).toHaveURL(
      'https://www.jawayezdimotorcycles.com/pages/history-of-jawa-yezdi-motorcycles'
    );

    await expect(this.main).toBeVisible();

    await expect(
      this.main.getByText('The Archives', { exact: true })
    ).toBeVisible();
  }

  // Jawa: all five bike redirections
  async verifyJawaBikeRedirections() {
    const productPaths = [
      '/products/jawa-42-bobber',
      '/products/jawa-42-fj',
      '/products/jawa-42',
      '/products/jawa-350-legacy-edition',
      '/products/jawa-perak'
    ];

    await expect(this.bikeLinks).toHaveCount(5);

    for (let i = 0; i < productPaths.length; i++) {
      if (i > 0) {
        await this.gotoJawa();
      }

      const bike = this.bikeLinks.locator(
        `xpath=self::a[@href="${productPaths[i]}"]`
      );

      await bike.scrollIntoViewIfNeeded();
      await expect(bike).toBeVisible();
      await bike.click();

      await expect(this.page).toHaveURL(
        'https://www.jawayezdimotorcycles.com' + productPaths[i]
      );

      await expect(this.main).toBeVisible();

      await expect(
        this.page.getByRole('heading', {
          name: /^(404\b|page not found)/i
        })
      ).toHaveCount(0);
    }
  }

  // Yezdi: all three bike redirections
  async verifyYezdiBikeRedirections() {
    const productPaths = [
      '/products/yezdi-roadster',
      '/products/yezdi-adventure',
      '/products/yezdi-scrambler'
    ];

    await expect(this.bikeLinks).toHaveCount(3);

    for (let i = 0; i < productPaths.length; i++) {
      if (i > 0) {
        await this.gotoYezdi();
      }

      const bike = this.bikeLinks.locator(
        `xpath=self::a[@href="${productPaths[i]}"]`
      );

      await bike.scrollIntoViewIfNeeded();
      await expect(bike).toBeVisible();
      await bike.click();

      await expect(this.page).toHaveURL(
        'https://www.jawayezdimotorcycles.com' + productPaths[i]
      );

      await expect(this.main).toBeVisible();

      await expect(
        this.page.getByRole('heading', {
          name: /^(404\b|page not found)/i
        })
      ).toHaveCount(0);
    }
  }
}