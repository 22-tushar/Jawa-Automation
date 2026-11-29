import { expect } from '@playwright/test';

export class HomePage {
  constructor(page, isMobile = false) {
    this.page = page;
    this.isMobile = isMobile;

    // Header
    this.header = page.locator('header');

    this.logo = this.header.locator('a[href="/"]').filter({
      has: page.getByAltText('Jawa Yezdi Logo')
    });

    this.desktopMenu = this.header.locator('.header__nav--wrapper');

    this.menuButton = this.header.locator(
      'button[aria-controls="header-sidebar-menu"]'
    );

    this.mobileMenu = page.locator('#header-sidebar-menu');

    // Desktop brand menus
    this.jawaMenu = this.desktopMenu.locator('details').filter({
      has: page.locator('summary[data-url="/pages/jawa"]')
    });

    this.yezdiMenu = this.desktopMenu.locator('details').filter({
      has: page.locator('summary[data-url="/pages/yezdi"]')
    });

    // Mobile brand panels
    this.jawaMobilePanel = this.mobileMenu
      .locator('.panel__wrapper')
      .filter({
        has: page.locator('a[href="/pages/jawa"]')
      });

    this.yezdiMobilePanel = this.mobileMenu
      .locator('.panel__wrapper')
      .filter({
        has: page.locator('a[href="/pages/yezdi"]')
      });

    // Hero banner
    this.hero = page.locator('videos-carousel-component');

    this.activeHeroSlide = this.hero.locator(
      '.splide__slide.is-active:not(.splide__slide--clone)'
    );

    this.heroNext = this.hero.getByRole('button', {
      name: 'Next slide',
      exact: true
    });

    // Most Viewed
    this.bikeSlider = page.locator('carousel-component').filter({
      has: page.locator('a.logo-link')
    });

    this.bikeCards = this.bikeSlider.locator(
      '.splide__slide:not(.splide__slide--clone)'
    );

    this.bikeNext = this.bikeSlider.getByRole('button', {
      name: 'Next slide',
      exact: true
    });

    this.bikePrevious = this.bikeSlider.getByRole('button', {
      name: 'Previous slide',
      exact: true
    });

    // Footer
    this.footer = page.locator('footer.shopify-section--footer');

    this.footerLinks = this.footer.locator(
      'a:not([aria-label^="Follow on"])'
    );

    this.socialLinks = this.footer.locator('.social-media a');

    // Search
    this.searchButton = this.header.getByRole('link', {
      name: 'Search',
      exact: true
    });

    this.searchInput = page.getByRole('searchbox', {
      name: 'Search',
      exact: true
    });

    this.firstSearchProduct = page.locator(
      'main product-card .product-card__title a'
    ).first();
  }

  async goto() {
    await this.page.goto(
      'https://www.jawayezdimotorcycles.com/',
      { waitUntil: 'domcontentloaded' }
    );

    await expect(this.logo).toBeVisible();
  }

  // Shared internal-link redirection check
  async verifyInternalLink(link) {
    await expect(link).toBeVisible();

    const href = await link.getAttribute('href');
    expect(href, 'Link must have a destination').toBeTruthy();

    let expectedUrl = href;

    if (href.startsWith('/')) {
      expectedUrl = 'https://www.jawayezdimotorcycles.com' + href;
    }

    // Known redirect on the website
    if (
      expectedUrl ===
      'https://www.jawayezdimotorcycles.com/pages/community'
    ) {
      expectedUrl =
        'https://www.jawayezdimotorcycles.com/pages/kommuniti';
    }

    await link.click();
    await expect(this.page).toHaveURL(expectedUrl);

    await expect(this.page.locator('main')).toBeVisible();

    await expect(
      this.page.getByRole('heading', {
        name: /^(404\b|page not found)/i
      })
    ).toHaveCount(0);
  }

  // Open Jawa or Yezdi menu
  async openBrandMenu(brand) {
    let menu;

    if (this.isMobile) {
      await this.menuButton.click();
      await expect(this.mobileMenu).toBeVisible();

      await this.mobileMenu.getByRole('button', {
        name: brand,
        exact: true
      }).click();

      if (brand === 'Jawa') {
        menu = this.jawaMobilePanel;
      } else {
        menu = this.yezdiMobilePanel;
      }

      await expect(menu).toBeVisible();
    } else {
      if (brand === 'Jawa') {
        menu = this.jawaMenu;
      } else {
        menu = this.yezdiMenu;
      }

      await menu.locator('summary').hover();

      await expect(
        menu.locator('.collection-mega-menu')
      ).toBeVisible();
    }

    return menu;
  }

  // HP2: Desktop models and colour links
  async desktopBrandRedirections(brand) {
    await this.goto();

    let menu;

    if (brand === 'Jawa') {
      menu = this.jawaMenu;
    } else {
      menu = this.yezdiMenu;
    }

    const models = menu.locator('a.cmm__product');
    const modelCount = await models.count();

    expect(modelCount, brand + ' models').toBeGreaterThan(0);

    for (let i = 0; i < modelCount; i++) {
      await this.goto();

      const panelId = await models.nth(i).getAttribute(
        'aria-controls'
      );

      const colours = menu.locator(
        `[id="${panelId}"] .cmm-variants--desktop a`
      );

      const colourCount = await colours.count();
      expect(colourCount, 'Model colours').toBeGreaterThan(0);

      // Model redirection
      await this.openBrandMenu(brand);
      await this.verifyInternalLink(models.nth(i));

      // All colour redirections
      for (let j = 0; j < colourCount; j++) {
        await this.goto();
        await this.openBrandMenu(brand);
        await models.nth(i).hover();

        await this.verifyInternalLink(colours.nth(j));
      }
    }
  }

  // HP2: Mobile model dropdowns and colour links
  async mobileBrandRedirections(brand) {
    await this.goto();

    const menu = await this.openBrandMenu(brand);
    const models = menu.locator('.cmm-mobile-dropdown__details');
    const modelCount = await models.count();

    expect(modelCount, brand + ' models').toBeGreaterThan(0);

    for (let i = 0; i < modelCount; i++) {
      const colours = models.nth(i).locator(
        '.cmm-variants--mobile a'
      );

      const colourCount = await colours.count();
      expect(colourCount, 'Model colours').toBeGreaterThan(0);

      for (let j = 0; j < colourCount; j++) {
        await this.goto();
        await this.openBrandMenu(brand);
        await models.nth(i).locator('summary').click();

        await this.verifyInternalLink(colours.nth(j));
      }
    }
  }

  // HP2: Remaining main-navigation links
  async mainMenuRedirections() {
    const names = [
      'Rides & Kommuniti',
      'Service',
      'Dealers',
      'Become a Dealer'
    ];

    const expectedUrls = [
      'https://www.jawayezdimotorcycles.com/pages/kommuniti',
      'https://www.jawayezdimotorcycles.com/pages/service',
      'https://dealer.jawayezdimotorcycles.com/',
      'https://www.jawayezdimotorcycles.com/pages/become-a-dealer'
    ];

    for (let i = 0; i < names.length; i++) {
      await this.goto();

      let menu;

      if (this.isMobile) {
        await this.menuButton.click();
        await expect(this.mobileMenu).toBeVisible();

        menu = this.mobileMenu;
      } else {
        menu = this.desktopMenu;
      }

      const link = menu.getByRole('link', {
        name: names[i],
        exact: true
      });

      const target = await link.getAttribute('target');

      if (target === '_blank') {
        const [newPage] = await Promise.all([
          this.page.waitForEvent('popup'),
          link.click()
        ]);

        try {
          await expect(newPage).toHaveURL(expectedUrls[i]);
        } finally {
          await newPage.close();
        }
      } else {
        await link.click();
        await expect(this.page).toHaveURL(expectedUrls[i]);
      }
    }
  }

  // HP2: All menu redirections in one test
  async verifyAllMegamenuRedirections() {
    const brands = ['Jawa', 'Yezdi'];

    const expectedUrls = [
      'https://www.jawayezdimotorcycles.com/pages/jawa',
      'https://www.jawayezdimotorcycles.com/pages/yezdi'
    ];

    for (let i = 0; i < brands.length; i++) {
      if (this.isMobile) {
        await this.mobileBrandRedirections(brands[i]);
      } else {
        await this.desktopBrandRedirections(brands[i]);
      }

      // Brand page
      await this.goto();

      if (this.isMobile) {
        const menu = await this.openBrandMenu(brands[i]);

        await menu.getByRole('link', {
          name: 'Visit page',
          exact: true
        }).click();
      } else {
        if (brands[i] === 'Jawa') {
          await this.jawaMenu.locator('summary').click();
        } else {
          await this.yezdiMenu.locator('summary').click();
        }
      }

      await expect(this.page).toHaveURL(expectedUrls[i]);
    }

    await this.mainMenuRedirections();
  }

  // HP3: Hero banner autoscroll
  async verifyHeroAutoscroll() {
    await expect(this.hero).toHaveClass(/is-initialized/);
    await this.hero.scrollIntoViewIfNeeded();

    // Hover can pause autoplay.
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

  // HP4: Hero banner manual next
  async verifyHeroManualScroll() {
    await expect(this.hero).toHaveClass(/is-initialized/);
    await this.hero.scrollIntoViewIfNeeded();

    if (!this.isMobile) {
      await this.hero.hover();
    }

    await expect(this.activeHeroSlide).toHaveCount(1);

    const currentSlide = await this.activeHeroSlide.getAttribute(
      'aria-label'
    );

    // Example: "1 of 6"
    const slideNumbers = currentSlide.split(' of ');
    const position = Number(slideNumbers[0]);
    const total = Number(slideNumbers[1]);

    let nextPosition = position + 1;

    if (nextPosition > total) {
      nextPosition = 1;
    }

    await this.heroNext.click();

    await expect(this.activeHeroSlide).toHaveAttribute(
      'aria-label',
      nextPosition + ' of ' + total
    );
  }

  // Read the bikes currently displayed
  async visibleBikeNames() {
    return this.bikeSlider.locator(
      '.splide__slide.is-visible h2'
    ).allTextContents();
  }

  // HP5: Most Viewed next and previous
  async verifyMostViewedSlider() {
    await this.bikeSlider.scrollIntoViewIfNeeded();
    await expect(this.bikeSlider).toHaveClass(/is-initialized/);
    await expect(this.bikeCards).toHaveCount(5);

    const firstBikes = await this.visibleBikeNames();

    await expect(this.bikeNext).toBeEnabled();
    await this.bikeNext.click();

    await expect.poll(
      () => this.visibleBikeNames()
    ).not.toEqual(firstBikes);

    await expect(this.bikePrevious).toBeEnabled();
    await this.bikePrevious.click();

    await expect.poll(
      () => this.visibleBikeNames()
    ).toEqual(firstBikes);
  }

  // HP6: All Most Viewed bike redirections
  async verifyAllBikeRedirections() {
    const expectedUrls = [
      'https://www.jawayezdimotorcycles.com/products/jawa-42',
      'https://www.jawayezdimotorcycles.com/products/jawa-42-bobber',
      'https://www.jawayezdimotorcycles.com/products/jawa-42-fj',
      'https://www.jawayezdimotorcycles.com/products/yezdi-adventure',
      'https://www.jawayezdimotorcycles.com/products/yezdi-roadster'
    ];

    await expect(this.bikeCards).toHaveCount(expectedUrls.length);

    for (let i = 0; i < expectedUrls.length; i++) {
      await this.goto();
      await this.bikeSlider.scrollIntoViewIfNeeded();
      await expect(this.bikeSlider).toHaveClass(/is-initialized/);

      const card = this.bikeCards.nth(i);

      // Use the slider until this card is displayed.
      for (let j = 0; j < expectedUrls.length; j++) {
        const classes = await card.getAttribute('class');

        if (classes.split(' ').includes('is-visible')) {
          break;
        }

        const previousBikes = await this.visibleBikeNames();

        await expect(this.bikeNext).toBeEnabled();
        await this.bikeNext.click();

        await expect.poll(
          () => this.visibleBikeNames()
        ).not.toEqual(previousBikes);
      }

      await expect(card).toHaveClass(/\bis-visible\b/);
      await card.locator('a.logo-link').click();

      await expect(this.page).toHaveURL(expectedUrls[i]);
      await expect(this.page.locator('main')).toBeVisible();
    }
  }

  // HP7: All footer redirections
  async verifyAllFooterRedirections() {
    const count = await this.footerLinks.count();
    expect(count, 'Footer links').toBeGreaterThan(0);

    for (let i = 0; i < count; i++) {
      await this.goto();
      await this.footer.scrollIntoViewIfNeeded();

      const link = this.footerLinks.nth(i);
      const href = await link.getAttribute('href');
      const target = await link.getAttribute('target');

      // External Autumn credit
      if (href === 'https://www.weareautumn.com/') {
        if (target === '_blank') {
          const [newPage] = await Promise.all([
            this.page.waitForEvent('popup'),
            link.click()
          ]);

          try {
            await expect(newPage).toHaveURL(
              /^https:\/\/(www\.)?weareautumn\.com(\/|$)/
            );
          } finally {
            await newPage.close();
          }
        } else {
          await link.click();

          await expect(this.page).toHaveURL(
            /^https:\/\/(www\.)?weareautumn\.com(\/|$)/
          );
        }
      } else {
        await this.verifyInternalLink(link);
      }
    }
  }

  // HP8: Homepage social icons
  async verifySocialRedirections() {
    const names = [
      'Follow on YouTube',
      'Follow on LinkedIn'
    ];

    const expectedWebsites = [
  /^https:\/\/(www\.|m\.)?youtube\.com(\/|$)/,
  /^https:\/\/(www\.)?linkedin\.com(\/|$)/
];

    await expect(this.socialLinks).toHaveCount(names.length);

    for (let i = 0; i < names.length; i++) {
      await this.goto();
      await this.footer.scrollIntoViewIfNeeded();

      const link = this.footer.getByRole('link', {
        name: names[i],
        exact: true
      });

      const target = await link.getAttribute('target');

      if (target === '_blank') {
        const [newPage] = await Promise.all([
          this.page.waitForEvent('popup'),
          link.click()
        ]);

        try {
          await expect(newPage).toHaveURL(expectedWebsites[i]);
        } finally {
          await newPage.close();
        }
      } else {
        await link.click();
        await expect(this.page).toHaveURL(expectedWebsites[i]);
      }
    }
  }

  // HP9: Search Jawa 350
  async searchForJawa350() {
  if (this.isMobile) {
    await this.page.goto(
      'https://www.jawayezdimotorcycles.com/search',
      { waitUntil: 'domcontentloaded' }
    );
  } else {
    await this.searchButton.click();
  }

  await expect(this.searchInput).toBeVisible();
  await this.searchInput.fill('jawa 350');
  await this.searchInput.press('Enter');

  await expect(this.firstSearchProduct).toBeVisible();
  await expect(this.firstSearchProduct).toHaveText('Jawa 350');
}}