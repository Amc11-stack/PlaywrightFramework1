

// BasePage.js
// Base class for the Page Object Model in Playwright (JavaScript, CommonJS).
// Extend it in your own pages:
//
//   const { BasePage } = require('./BasePage');
//   class LoginPage extends BasePage {
//     constructor(page) {
//       super(page);
//       this.username = '#username';
//       this.password = '#password';
//       this.submit = 'button[type="submit"]';
//     }
//     async login(user, pass) {
//       await this.fill(this.username, user);
//       await this.fill(this.password, pass);
//       await this.click(this.submit);
//     }
//   }

import { expect } from '@playwright/test';

export class BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   * @param {{ timeout?: number }} [options]
   */
  constructor(page, options = {}) {
    this.page = page;
    this.timeout = options.timeout ?? 30_000;
  }

  // ---------------------------------------------------------------------------
  // Locators
  // ---------------------------------------------------------------------------

  /** Accepts a selector string or an existing Locator. */
  locator(selector) {
    return typeof selector === 'string' ? this.page.locator(selector) : selector;
  }

  getByRole(role, options) {
    return this.page.getByRole(role, options);
  }

  getByText(text, options) {
    return this.page.getByText(text, options);
  }

  getByLabel(text, options) {
    return this.page.getByLabel(text, options);
  }

  getByPlaceholder(text, options) {
    return this.page.getByPlaceholder(text, options);
  }

  getByTestId(id) {
    return this.page.getByTestId(id);
  }

  // ---------------------------------------------------------------------------
  // Navigation
  // ---------------------------------------------------------------------------

  async goto(url = '/', options = {}) {
    await this.page.goto(url, { waitUntil: 'domcontentloaded', ...options });
  }

  async reload() {
    await this.page.reload();
  }

  async goBack() {
    await this.page.goBack();
  }

  async goForward() {
    await this.page.goForward();
  }

  async waitForUrl(urlOrRegex, options = {}) {
    await this.page.waitForURL(urlOrRegex, { timeout: this.timeout, ...options });
  }

  async waitForPageLoad(state = 'load') {
    await this.page.waitForLoadState(state);
  }

  async waitForNetworkIdle() {
    await this.page.waitForLoadState('networkidle');
  }

  getUrl() {
    return this.page.url();
  }

  async getTitle() {
    return this.page.title();
  }

  // ---------------------------------------------------------------------------
  // Actions
  // ---------------------------------------------------------------------------

  async click(selector, options = {}) {
    // const el = this.locator(selector);
    const el = selector;
    await el.waitFor({ state: 'visible', timeout: this.timeout });
    await el.click(options);
    
  }

  async doubleClick(selector, options = {}) {
    await this.locator(selector).dblclick(options);
  }

  async rightClick(selector) {
    await this.locator(selector).click({ button: 'right' });
  }

  async hover(selector) {
    await this.locator(selector).hover();
  }

  /** Clears the field, then fills it. */
  async fill(selector, value) {
    const el = this.locator(selector);
    await el.waitFor({ state: 'visible', timeout: this.timeout });
    await el.fill(value);
  }

  /** Types key by key (use when fill() doesn't trigger key events). */
  async type(selector, text, delay = 50) {
    await this.locator(selector).pressSequentially(text, { delay });
  }

  async clear(selector) {
    await this.locator(selector).clear();
  }

  async press(selector, key) {
    await this.locator(selector).press(key);
  }

  async pressKey(key) {
    await this.page.keyboard.press(key);
  }

  async check(selector) {
    await this.locator(selector).check();
  }

  async uncheck(selector) {
    await this.locator(selector).uncheck();
  }

  async selectOption(selector, value) {
    // value: string | { label } | { index } | array
    await this.locator(selector).selectOption(value);
  }

  async uploadFile(selector, filePaths) {
    await this.locator(selector).setInputFiles(filePaths);
  }

  async dragAndDrop(source, target) {
    await this.locator(source).dragTo(this.locator(target));
  }

  async scrollIntoView(selector) {
    await this.locator(selector).scrollIntoViewIfNeeded();
  }

  async scrollToBottom() {
    await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  }

  async scrollToTop() {
    await this.page.evaluate(() => window.scrollTo(0, 0));
  }

  async focus(selector) {
    await this.locator(selector).focus();
  }

  // ---------------------------------------------------------------------------
  // Reading values
  // ---------------------------------------------------------------------------

  async getText(selector) {
    return (await this.locator(selector).innerText()).trim();
  }

  async getAllTexts(selector) {
    return this.locator(selector).allInnerTexts();
  }

  async getInputValue(selector) {
    return this.locator(selector).inputValue();
  }

  async getAttribute(selector, name) {
    return this.locator(selector).getAttribute(name);
  }

  async count(selector) {
    return this.locator(selector).count();
  }

  // ---------------------------------------------------------------------------
  // State checks (return booleans)
  // ---------------------------------------------------------------------------

  async isVisible(selector) {
    return this.locator(selector).isVisible();
  }

  async isEnabled(selector) {
    return this.locator(selector).isEnabled();
  }

  async isChecked(selector) {
    return this.locator(selector).isChecked();
  }

  // ---------------------------------------------------------------------------
  // Waits
  // ---------------------------------------------------------------------------

  async waitForVisible(selector, timeout = this.timeout) {
    await this.locator(selector).waitFor({ state: 'visible', timeout });
  }

  async waitForHidden(selector, timeout = this.timeout) {
    await this.locator(selector).waitFor({ state: 'hidden', timeout });
  }

  async waitForAttached(selector, timeout = this.timeout) {
    await this.locator(selector).waitFor({ state: 'attached', timeout });
  }

  async waitForResponse(urlOrPredicate, action) {
    const [response] = await Promise.all([
      this.page.waitForResponse(urlOrPredicate),
      action?.(),
    ]);
    return response;
  }

  async waitForRequest(urlOrPredicate, action) {
    const [request] = await Promise.all([
      this.page.waitForRequest(urlOrPredicate),
      action?.(),
    ]);
    return request;
  }

  /** Avoid in real tests; useful only when debugging. */
  async sleep(ms) {
    await this.page.waitForTimeout(ms);
  }

  // ---------------------------------------------------------------------------
  // Assertions (auto-retrying)
  // ---------------------------------------------------------------------------

  async expectVisible(selector) {
    await expect(this.locator(selector)).toBeVisible();
  }

  async expectHidden(selector) {
    await expect(this.locator(selector)).toBeHidden();
  }

  async expectText(selector, text) {
    await expect(this.locator(selector)).toHaveText(text);
  }

  async expectContainsText(selector, text) {
    await expect(this.locator(selector)).toContainText(text);
  }

  async expectValue(selector, value) {
    await expect(this.locator(selector)).toHaveValue(value);
  }

  async expectEnabled(selector) {
    await expect(this.locator(selector)).toBeEnabled();
  }

  async expectDisabled(selector) {
    await expect(this.locator(selector)).toBeDisabled();
  }

  async expectCount(selector, n) {
    await expect(this.locator(selector)).toHaveCount(n);
  }

  async expectUrl(urlOrRegex) {
    await expect(this.page).toHaveURL(urlOrRegex);
  }

  async expectTitle(titleOrRegex) {
    await expect(this.page).toHaveTitle(titleOrRegex);
  }

  // ---------------------------------------------------------------------------
  // Dialogs, frames, tabs
  // ---------------------------------------------------------------------------

  /** Registers a one-time handler for the next alert/confirm/prompt. */
  handleNextDialog(accept = true, promptText) {
    this.page.once('dialog', (dialog) =>
      accept ? dialog.accept(promptText) : dialog.dismiss()
    );
  }

  frame(selector) {
    return this.page.frameLocator(selector);
  }

  /** Runs an action that opens a new tab and returns the new Page. */
  async switchToNewTab(action) {
    const [newPage] = await Promise.all([
      this.page.context().waitForEvent('page'),
      action(),
    ]);
    await newPage.waitForLoadState();
    return newPage;
  }

  async downloadFile(action, savePath) {
    const [download] = await Promise.all([
      this.page.waitForEvent('download'),
      action(),
    ]);
    if (savePath) await download.saveAs(savePath);
    return download;
  }

  // ---------------------------------------------------------------------------
  // Misc / utilities
  // ---------------------------------------------------------------------------

  async screenshot(path, options = {}) {
    return this.page.screenshot({ path, fullPage: true, ...options });
  }

  async evaluate(fn, arg) {
    return this.page.evaluate(fn, arg);
  }

  async setCookie(cookies) {
    await this.page.context().addCookies(cookies);
  }

  async clearCookies() {
    await this.page.context().clearCookies();
  }

  async getLocalStorageItem(key) {
    return this.page.evaluate((k) => window.localStorage.getItem(k), key);
  }

  async setLocalStorageItem(key, value) {
    await this.page.evaluate(([k, v]) => window.localStorage.setItem(k, v), [key, value]);
  }

  async assertUrlNotContains(Value){
    
      await expect(this.page).not.toHaveURL(Value);

  }

  async button(name) {
    return this.page.getByRole('button', { name: name,exact:true });
}
}

