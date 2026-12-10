const { test, expect } = require('@playwright/test');
const { SurgeriesPage } = require('../pages/SurgeriesPage');
const { readJsonData, readCsvData } = require('../utils/dataReader');

// Load external JSON & CSV test datasets
const jsonTestData = readJsonData('data/treatments.json');
const csvTreatments = readCsvData('data/treatments.csv');

test.describe('TS_Surgery_04 - Practo Surgeries Treatment Navigation & Support Handoff (TDD)', () => {
  /** @type {SurgeriesPage} */
  let surgeriesPage;

  test.beforeEach(async ({ page }) => {
    surgeriesPage = new SurgeriesPage(page);
    await surgeriesPage.blockOutboundLeadSubmission();
    await surgeriesPage.navigateToSurgeries();
  });

  // -------------------------------------------------------------------------
  // 1. STATIC POSITIVE TESTS (TC_Surgery_04_01, TC_Surgery_04_02, TC_Surgery_04_03)
  // -------------------------------------------------------------------------
  test('TC_Surgery_04_01: Open Piles treatment and verify treatment context in consultation modal', async () => {
    await surgeriesPage.openTreatmentModal('Piles');
    const modalText = await surgeriesPage.getModalText();

    expect(modalText).toContain('Book an appointment for Piles with our expert surgeon');
    await expect(surgeriesPage.modalNameInputById).toBeVisible();
    await expect(surgeriesPage.modalPhoneByPlaceholder).toBeVisible();
    await expect(surgeriesPage.modalCityTrigger).toBeVisible();
    await expect(surgeriesPage.modalBookAppointmentByRole).toBeVisible();
  });

  test('TC_Surgery_04_02: Open Varicose Veins treatment consultation modal', async () => {
    await surgeriesPage.openTreatmentModal('Varicose Veins');
    const modalText = await surgeriesPage.getModalText();

    expect(modalText).toContain('Book an appointment for Varicose Veins with our expert surgeon');
  });

  test('TC_Surgery_04_03 & TC_Surgery_04_05: Open Hernia treatment and verify consultation form opens without booking', async () => {
    await surgeriesPage.openTreatmentModal('Hernia');
    const modalText = await surgeriesPage.getModalText();

    expect(modalText).toContain('Book an appointment for Hernia with our expert surgeon');
    await expect(surgeriesPage.modalBookAppointmentBtn).toBeVisible();
    await surgeriesPage.closeTreatmentModal();
    expect(await surgeriesPage.isModalOpen()).toBe(false);
  });

  // -------------------------------------------------------------------------
  // 2. STATE ISOLATION TEST (TC_Surgery_04_07)
  // -------------------------------------------------------------------------
  test('TC_Surgery_04_07: Switch treatment from Piles to Hernia without stale content', async () => {
    await surgeriesPage.openTreatmentModal('Piles');
    expect(await surgeriesPage.getModalText()).toContain('Book an appointment for Piles');

    await surgeriesPage.closeTreatmentModal();
    await surgeriesPage.openTreatmentModal('Hernia');

    const herniaModalText = await surgeriesPage.getModalText();
    expect(herniaModalText).toContain('Book an appointment for Hernia with our expert surgeon');
    expect(herniaModalText).not.toContain('Piles');
  });

  // -------------------------------------------------------------------------
  // 3. WHATSAPP SUPPORT HANDOFF TEST (TC_Surgery_03 & TC_Surgery_04_08)
  // -------------------------------------------------------------------------
  test('TC_Surgery_03 & TC_Surgery_04_08: Verify Chat with Us points to official WhatsApp URL', async () => {
    const whatsapp = await surgeriesPage.getWhatsAppSupportDetails();

    expect(whatsapp.labelVisible).toBe(true);
    expect(whatsapp.visible).toBe(true);
    expect(whatsapp.href).toBeTruthy();
    expect(whatsapp.href).toMatch(/^https:\/\/(wa\.me|api\.whatsapp\.com)\//);
  });

  // -------------------------------------------------------------------------
  // 4. PARAMETERIZED / DATA-DRIVEN TESTS FROM JSON (TC_Surgery_04_04)
  // -------------------------------------------------------------------------
  for (const dataset of jsonTestData.dataDrivenTreatments) {
    test(`${dataset.testCaseId} [JSON Data-Driven]: Navigate to "${dataset.treatment}" treatment modal`, async () => {
      await surgeriesPage.openTreatmentModal(dataset.treatment);
      const modalText = await surgeriesPage.getModalText();

      expect(modalText).toContain(`Book an appointment for ${dataset.expectedHeadingKeyword}`);
      await surgeriesPage.closeTreatmentModal();
    });
  }

  // -------------------------------------------------------------------------
  // 5. PARAMETERIZED / DATA-DRIVEN TESTS FROM CSV (TC_Surgery_02)
  // -------------------------------------------------------------------------
  for (const row of csvTreatments) {
    test(`${row.testCaseId} [CSV Data-Driven]: Fill consultation form for "${row.treatment}" (${row.city}) without live OTP submission`, async () => {
      await surgeriesPage.openTreatmentModal(row.treatment);
      const modalText = await surgeriesPage.getModalText();
      expect(modalText).toContain(`Book an appointment for ${row.treatment}`);

      await surgeriesPage.fillTreatmentConsultationForm(
        row.patientName,
        row.mobileNumber,
        row.city
      );

      await expect(surgeriesPage.modalNameInputById).toHaveValue(row.patientName);
      await expect(surgeriesPage.modalPhoneInputById).toHaveValue(row.mobileNumber);
      await expect(surgeriesPage.modalBookAppointmentByRole).toBeEnabled();

      await surgeriesPage.closeTreatmentModal();
    });
  }

  // -------------------------------------------------------------------------
  // 6. NEGATIVE TESTS (TC_Surgery_04_09, TC_Surgery_04_10)
  // -------------------------------------------------------------------------
  test('TC_Surgery_04_09 [Negative]: Validate empty mandatory fields in Hernia consultation modal', async () => {
    await surgeriesPage.openTreatmentModal('Hernia');

    // Note: Per defect DF_Surgery_10, blurring empty fields alone does not trigger errors,
    // so we trigger validation via Book Appointment with outbound submission blocked.
    await surgeriesPage.clickBookAppointmentInModal();

    await expect(surgeriesPage.invalidNameError.first()).toBeVisible();
    await expect(surgeriesPage.invalidPhoneError.first()).toBeVisible();
    await expect(surgeriesPage.missingCityError.first()).toBeVisible();
    expect(await surgeriesPage.isModalOpen()).toBe(true);
  });

  for (const treatment of ['Piles', 'Hernia']) {
    test(`TC_Surgery_04_10 [Negative - Parameterized]: Reject short phone (${jsonTestData.negativeTestData.shortPhone}) in ${treatment} modal`, async () => {
      await surgeriesPage.openTreatmentModal(treatment);
      await surgeriesPage.enterPhoneAndBlur(jsonTestData.negativeTestData.shortPhone);

      await expect(surgeriesPage.invalidPhoneError.first()).toBeVisible();
      await expect(surgeriesPage.invalidPhoneError.first()).toContainText(
        jsonTestData.negativeTestData.expectedPhoneError
      );
    });
  }
});
