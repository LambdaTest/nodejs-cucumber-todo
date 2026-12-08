'use strict';

const assert = require('assert');
const { When, Then } = require('@cucumber/cucumber');
const { until } = require('selenium-webdriver');

// Visitors from some countries (UK, EU) get a cookie banner that covers the lower part of the page.
// When it blocks a click, accept it the way a user would and click again.
async function click(driver, element) {
  try {
    await element.click();
  } catch (err) {
    if (err.name !== 'ElementClickInterceptedError') throw err;
    const banner = await driver.findElement({ id: 'CybotCookiebotDialog' }).catch(() => { throw err; });
    await driver.findElement({ id: 'CybotCookiebotDialogBodyLevelButtonLevelOptinAllowAll' }).click();
    await driver.wait(until.elementIsNotVisible(banner), 10000);
    await element.click();
  }
}

When('visit url {string}', async function (url) {
  await this.driver.get(url);
});

When('field with name "First Item" is present check the box', async function () {
  const checkbox = await this.driver.findElement({ name: 'li1' });
  await click(this.driver, checkbox);
});

When('field with name "Second Item" is present check the box', async function () {
  const checkbox = await this.driver.findElement({ name: 'li3' });
  await click(this.driver, checkbox);
});

When('select the textbox add {string} in the box', async function (text) {
  const textbox = await this.driver.findElement({ id: 'sampletodotext' });
  await click(this.driver, textbox);
  await textbox.sendKeys(text);
});

Then('click the {string}', async function (buttonId) {
  const btn = await this.driver.findElement({ id: buttonId });
  await click(this.driver, btn);
});

Then('I must see title {string}', async function (expectedTitle) {
  const actualTitle = await this.driver.getTitle();
  assert.strictEqual(
    actualTitle,
    expectedTitle,
    `Expected title to be "${expectedTitle}", but got "${actualTitle}"`
  );
});
