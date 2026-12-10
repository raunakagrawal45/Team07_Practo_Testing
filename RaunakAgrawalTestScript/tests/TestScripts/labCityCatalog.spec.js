const { test, expect } = require('@playwright/test');
const { LabTestsActions } = require('../PageActions/LabTestsActions');
const { normalizeText } = require('../CommonMethods/CommonUtils');
const dataDrivenCitiesData = require('../TestData/dataDrivenCities.json');

const STATIC_CITY = 'Pune';
const INVALID_CITY = 'XYZCity123';

test.describe('TS_Lab_03: Lab Tests City Catalog & Cart Behavior', () => {
  test(`TC_Lab_03_01: loads static ${STATIC_CITY} lab catalog`, async ({ page }) => {
    const labActions = new LabTestsActions(page);
    await labActions.open();
    await labActions.selectCity(STATIC_CITY);

    expect(normalizeText(await labActions.getActiveCityName())).toBe(
      normalizeText(STATIC_CITY)
    );
    await expect(labActions.getFirstAddToCartButton()).toBeVisible();
  });

  for (const cityName of dataDrivenCitiesData.dataDrivenCities) {
    test(`TC_Lab_03_04: loads parameterized ${cityName} lab catalog`, async ({ page }) => {
      const labActions = new LabTestsActions(page);
      await labActions.open();
      await labActions.selectCity(cityName);

      expect(normalizeText(await labActions.getActiveCityName())).toBe(normalizeText(cityName));
      await expect(labActions.getFirstAddToCartButton()).toBeVisible();
    });
  }

  test('TC_Lab_03_05: switches Pune to Mumbai with empty cart', async ({ page }) => {
    const labActions = new LabTestsActions(page);
    await labActions.open();
    await labActions.selectCity('Pune');
    expect(await labActions.getCartBadgeCount()).toBe(0);

    await labActions.selectCity('Mumbai');
    expect(normalizeText(await labActions.getActiveCityName())).toBe('mumbai');
    expect(await labActions.getCartBadgeCount()).toBe(0);
  });

  test('TC_Lab_03_06: adds test to cart after switching Pune to Delhi', async ({ page }) => {
    const labActions = new LabTestsActions(page);
    await labActions.open();
    await labActions.selectCity('Pune');
    await labActions.selectCity('Delhi');
    await labActions.addFirstCatalogTestToCart();

    await expect.poll(() => labActions.getCartBadgeCount()).toBe(1);
  });

  test('TC_Lab_03_07: resets guest cart when switching city with existing item', async ({
    page,
  }) => {
    const labActions = new LabTestsActions(page);
    await labActions.open();
    await labActions.selectCity('Pune');
    await labActions.addFirstCatalogTestToCart();
    await expect.poll(() => labActions.getCartBadgeCount()).toBe(1);

    await labActions.selectCity('Mumbai');
    await expect.poll(() => labActions.getCartBadgeCount()).toBe(0);
  });

  test('TC_Lab_03_08: preserves Mumbai catalog after page refresh', async ({ page }) => {
    const labActions = new LabTestsActions(page);
    await labActions.open();
    await labActions.selectCity('Mumbai');
    await labActions.reloadCatalog();

    expect(normalizeText(await labActions.getActiveCityName())).toBe('mumbai');
    await expect(labActions.getFirstAddToCartButton()).toBeVisible();
  });

  test('TC_Lab_03_09: rejects unsupported city input', async ({ page }) => {
    const labActions = new LabTestsActions(page);
    await labActions.open();
    await labActions.typeUnsupportedCity(INVALID_CITY);

    expect(await labActions.isCityOptionVisible(INVALID_CITY)).toBe(false);
    expect(normalizeText(page.url())).not.toContain(normalizeText(INVALID_CITY));
  });
});
