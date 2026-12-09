const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

Given('the user is on the Practo Surgeries page', async function () {
  await this.surgeriesPage.navigateToSurgeries();
});

When('the user selects the {string} treatment under Treatments Offered', async function (treatmentName) {
  await this.surgeriesPage.openTreatmentModal(treatmentName);
});

When('the user closes the treatment consultation modal', async function () {
  await this.surgeriesPage.closeTreatmentModal();
});

When('the user inspects the Chat with Us WhatsApp support link', async function () {
  this.whatsappDetails = await this.surgeriesPage.getWhatsAppSupportDetails();
});

When('the user enters short phone number {string} and blurs the field', async function (invalidPhone) {
  await this.surgeriesPage.enterPhoneAndBlur(invalidPhone);
});

When('the user clicks Book Appointment with empty mandatory fields', async function () {
  await this.surgeriesPage.clickBookAppointmentInModal();
});

When('the user verifies treatment consultation readiness for the following datasets:', async function (dataTable) {
  const rows = dataTable.hashes();
  this.verifiedRows = [];

  for (const row of rows) {
    await this.surgeriesPage.openTreatmentModal(row.treatment);
    const modalText = await this.surgeriesPage.getModalText();
    expect(modalText).toContain(`Book an appointment for ${row.treatment}`);

    await this.surgeriesPage.fillTreatmentConsultationForm(row.patientName, row.mobileNumber, row.city);

    // Verify entered values without submitting a live booking/OTP
    await expect(this.surgeriesPage.modalNameInputById).toHaveValue(row.patientName);
    await expect(this.surgeriesPage.modalPhoneInputById).toHaveValue(row.mobileNumber);
    await expect(this.surgeriesPage.modalBookAppointmentByRole).toBeEnabled();

    this.verifiedRows.push(row.treatment);
    await this.surgeriesPage.closeTreatmentModal();
  }
});

Then('the consultation modal should display treatment context for {string}', async function (expectedTreatment) {
  const modalText = await this.surgeriesPage.getModalText();
  expect(modalText).toContain(`Book an appointment for ${expectedTreatment} with our expert surgeon`);
});

Then('the consultation modal should not contain stale text {string}', async function (staleText) {
  const modalText = await this.surgeriesPage.getModalText();
  expect(modalText).not.toContain(staleText);
});

Then('the consultation form should contain Name, Contact Number, City, and Book Appointment controls', async function () {
  await expect(this.surgeriesPage.modalNameInputById).toBeVisible();
  await expect(this.surgeriesPage.modalPhoneByPlaceholder).toBeVisible();
  await expect(this.surgeriesPage.modalCityTrigger).toBeVisible();
  await expect(this.surgeriesPage.modalBookAppointmentByRole).toBeVisible();
});

Then('the WhatsApp support destination should point to an official WhatsApp URL', async function () {
  expect(this.whatsappDetails.labelVisible).toBe(true);
  expect(this.whatsappDetails.visible).toBe(true);
  expect(this.whatsappDetails.href).toMatch(/^https:\/\/(wa\.me|api\.whatsapp\.com)\//);
});

Then('the local phone validation error {string} should be visible', async function (expectedError) {
  await expect(this.surgeriesPage.invalidPhoneError.first()).toBeVisible();
  await expect(this.surgeriesPage.invalidPhoneError.first()).toContainText(expectedError);
});

Then('the modal should display mandatory field validation errors and remain open', async function () {
  await expect(this.surgeriesPage.invalidNameError.first()).toBeVisible();
  await expect(this.surgeriesPage.invalidPhoneError.first()).toBeVisible();
  await expect(this.surgeriesPage.missingCityError.first()).toBeVisible();
  expect(await this.surgeriesPage.isModalOpen()).toBe(true);
});

Then('all DataTable treatment consultation forms should be validated without live OTP submission', async function () {
  expect(this.verifiedRows.length).toBeGreaterThan(0);
});
