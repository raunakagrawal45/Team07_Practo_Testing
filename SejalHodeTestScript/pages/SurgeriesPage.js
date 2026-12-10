const { expect } = require('@playwright/test');

/**
 * Page Object Model (POM) for Practo Care Surgeries (/care).
 * Demonstrates all major Playwright locator strategies:
 *   1. ID selector          (#Name-AIlment-Lead-Form, #Phone-AIlment-Lead-Form)
 *   2. CSS selector         (div[role="button"][class*="SurgeryList-module_tile"], button[class*="ailmentLeadForm-module_submit-cta"])
 *   3. XPath selector       (xpath=//h2[normalize-space()='Treatments Offered'], treatment tile XPath)
 *   4. Attribute selector   (a[href*="wa.me"])
 *   5. getByRole            (modal Book Appointment button)
 *   6. getByText            (Chat with Us label, validation messages)
 *   7. getByPlaceholder     (Name*, Contact Number*)
 */
class SurgeriesPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.url = 'https://www.practo.com/care';

    // XPath locator: "Treatments Offered" section heading
    this.treatmentsOfferedHeading = page.locator("xpath=//h2[normalize-space()='Treatments Offered']");

    // CSS locator: Open modal overlay container (first() selects outer treatment modal when nested city modal opens)
    this.openModalOverlay = page.locator('[class*="BaseModal-module_overlayOpen"]');

    // ID locators: Treatment consultation modal Name and Contact Number inputs
    this.modalNameInputById = page.locator('#Name-AIlment-Lead-Form');
    this.modalPhoneInputById = page.locator('#Phone-AIlment-Lead-Form');

    // Placeholder locators: Alternative built-in locators for modal fields
    this.modalNameByPlaceholder = page.getByPlaceholder('Name*');
    this.modalPhoneByPlaceholder = page.getByPlaceholder('Contact Number*');

    // CSS & Role locators: Modal city field trigger and Book Appointment button
    this.modalCityTrigger = this.openModalOverlay.first().getByText('City*', { exact: true });
    this.modalBookAppointmentBtn = this.openModalOverlay.first().locator('button[class*="ailmentLeadForm-module_submit-cta"]');
    this.modalBookAppointmentByRole = this.openModalOverlay.first().getByRole('button', { name: 'Book Appointment' });

    // Text locators: Local validation errors shown inside the treatment modal
    this.invalidPhoneError = page.getByText('Invalid Phone Number');
    this.invalidNameError = page.getByText('Invalid User Name');
    this.missingCityError = page.getByText('Please pick a value');

    // Text & Attribute locators: "Chat with Us" WhatsApp support section
    this.chatWithUsLabel = page.getByText('Chat with Us', { exact: true });
    this.whatsappSupportLink = page.locator('a[href*="wa.me"]');
  }

  /**
   * Navigates directly to the Practo Surgeries (/care) page and waits for Treatments Offered to render.
   */
  async navigateToSurgeries() {
    await this.page.goto(this.url, { waitUntil: 'domcontentloaded', timeout: 45000 });
    await this.treatmentsOfferedHeading.scrollIntoViewIfNeeded();
    await expect(this.treatmentsOfferedHeading).toBeVisible({ timeout: 15000 });
  }

  /**
   * Intercepts outbound lead-submission API calls so automated tests NEVER send live OTPs or create real bookings.
   */
  async blockOutboundLeadSubmission() {
    await this.page.route('**/*', (route) => {
      const req = route.request();
      const url = req.url();
      if (req.method() === 'POST' && /lead|callback|otp|appointment/i.test(url)) {
        return route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify({ intercepted: true, message: 'Blocked in test mode' }),
        });
      }
      return route.continue();
    });
  }

  /**
   * Returns an XPath locator for a specific treatment tile under Treatments Offered.
   * @param {string} treatmentName - e.g., "Piles", "Varicose Veins", "Hernia", "Lasik"
   */
  getTreatmentTile(treatmentName) {
    return this.page.locator(
      `xpath=//div[@role='button' and contains(@class,'SurgeryList-module_tile')][.//span[normalize-space()='${treatmentName}']]`
    );
  }

  /**
   * Clicks a treatment tile to open its treatment-specific consultation modal.
   * @param {string} treatmentName
   */
  async openTreatmentModal(treatmentName) {
    const tile = this.getTreatmentTile(treatmentName);
    await tile.scrollIntoViewIfNeeded();
    await expect(tile).toBeVisible({ timeout: 10000 });
    await tile.click();
    await expect(this.openModalOverlay.first()).toBeVisible({ timeout: 10000 });
  }

  /**
   * Reads the visible text of the currently open treatment consultation modal.
   * @returns {Promise<string>}
   */
  async getModalText() {
    await expect(this.openModalOverlay.first()).toBeVisible({ timeout: 10000 });
    return (await this.openModalOverlay.first().innerText()).trim();
  }

  /**
   * Checks whether a treatment consultation modal is currently open.
   * @returns {Promise<boolean>}
   */
  async isModalOpen() {
    return (await this.openModalOverlay.count()) > 0;
  }

  /**
   * Closes the open treatment consultation modal by clicking the backdrop edge
   * and verifies the modal overlay closes cleanly.
   */
  async closeTreatmentModal() {
    let attempts = 0;
    while ((await this.isModalOpen()) && attempts < 4) {
      const beforeCount = await this.openModalOverlay.count();
      const targetOverlay = this.openModalOverlay.last();
      await targetOverlay.click({ position: { x: 10, y: 10 }, force: true });
      try {
        await expect(this.openModalOverlay).toHaveCount(Math.max(0, beforeCount - 1), { timeout: 3000 });
      } catch {
        // Retry once after animation settles if React transition absorbed the click
        await this.page.waitForTimeout(300);
      }
      attempts += 1;
    }
    await expect(this.openModalOverlay).toHaveCount(0, { timeout: 5000 });
  }

  /**
   * Fills Name, Contact Number, and optionally selects City inside the open treatment modal.
   * Uses ID, Placeholder, and scoped modal locators together.
   * @param {string} name
   * @param {string} phone
   * @param {string} [city]
   */
  async fillTreatmentConsultationForm(name, phone, city) {
    await expect(this.modalNameInputById).toBeVisible();
    await this.modalNameInputById.fill(name);
    await this.modalPhoneByPlaceholder.fill(phone);

    if (city) {
      await this.modalCityTrigger.click();
      // Nested "Select City" modal opens as the last overlay
      const cityModal = this.openModalOverlay.last();
      await expect(cityModal).toContainText('Select City', { timeout: 5000 });
      const cityOption = cityModal.getByText(city, { exact: false }).first();
      await expect(cityOption).toBeVisible({ timeout: 5000 });
      await cityOption.click();
      // Wait for nested city modal to close back to the single treatment modal
      await expect(this.openModalOverlay).toHaveCount(1, { timeout: 5000 });
    }
  }

  /**
   * Enters a phone number into the modal Contact Number* field and blurs it to trigger local validation.
   * @param {string} phone
   */
  async enterPhoneAndBlur(phone) {
    await expect(this.modalPhoneInputById).toBeVisible();
    await this.modalPhoneInputById.fill(phone);
    await this.modalPhoneInputById.blur();
  }

  /**
   * Clicks the Book Appointment CTA inside the treatment consultation modal.
   */
  async clickBookAppointmentInModal() {
    await expect(this.modalBookAppointmentByRole).toBeVisible();
    await this.modalBookAppointmentByRole.click();
  }

  /**
   * Triggers blur on empty Name and Contact Number fields in the modal to test blank-blur behavior.
   */
  async blurEmptyModalFields() {
    await this.modalNameInputById.focus();
    await this.modalNameInputById.blur();
    await this.modalPhoneInputById.focus();
    await this.modalPhoneInputById.blur();
  }

  /**
   * Returns the href attribute and visible text of the WhatsApp "Chat with Us" support link.
   * @returns {Promise<{visible: boolean, href: string | null, labelVisible: boolean}>}
   */
  async getWhatsAppSupportDetails() {
    await this.chatWithUsLabel.scrollIntoViewIfNeeded();
    const labelVisible = await this.chatWithUsLabel.isVisible();
    const linkVisible = await this.whatsappSupportLink.first().isVisible();
    const href = await this.whatsappSupportLink.first().getAttribute('href');
    return {
      labelVisible,
      visible: linkVisible,
      href,
    };
  }
}

module.exports = { SurgeriesPage };
