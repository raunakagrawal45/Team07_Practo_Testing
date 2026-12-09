async function fillInput(inputLocator, textValue) {
  await inputLocator.fill('');
  await inputLocator.fill(textValue);
}

async function fillAndSelectFirst(inputLocator, suggestionLocator, textValue) {
  await fillInput(inputLocator, textValue);
  await suggestionLocator.first().click();
}

async function clickAndCaptureDialog(page, triggerLocator) {
  let dialogMessage = null;

  page.once('dialog', async (dialog) => {
    dialogMessage = dialog.message();
    await dialog.accept();
  });

  await triggerLocator.click();
  return dialogMessage;
}

module.exports = {
  fillInput,
  fillAndSelectFirst,
  clickAndCaptureDialog,
};
