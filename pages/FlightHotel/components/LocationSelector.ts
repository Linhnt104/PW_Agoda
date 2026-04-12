import { expect, Locator, Page } from '@playwright/test';

export class LocationHSelector {
  readonly page: Page;

  private departurePlaceInput: Locator;
  private departurePlaceOption: Locator;
  private destinationPlaceInput: Locator;
  private destinationPlaceOption: Locator;

  constructor(page: Page) {
    this.page = page;
    this.departurePlaceInput = page.locator("//input[@placeholder='Flying from']");
    this.departurePlaceOption = page.locator("(//ul[@aria-label='Flying from']//li)[2]");
    this.destinationPlaceInput = page.locator("//input[@placeholder='Flying to']");
    this.destinationPlaceOption = page.locator("(//ul[@aria-label='Flying to']//li)[2]");
  }

  async set(from: string, to: string) {
    await this.departurePlaceInput.fill(from);
    await this.departurePlaceOption.click();
    await this.destinationPlaceInput.fill(to);
    await this.destinationPlaceOption.click();
  }

  stayingAt(to: string) {
    return this.page.locator(`//input[@id='textInput' and contains(@value, '${to}')]`);
  }

  // async stayAtSync(to: string) {
  //   await expect(this.stayingAt(to)).toContain(to);
  // }
}