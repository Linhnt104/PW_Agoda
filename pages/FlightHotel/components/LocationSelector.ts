import { expect, Page } from '@playwright/test';

export class LocationHSelector {
  constructor(private page: Page) {}

  private departurePlaceInput = "//input[@placeholder='Flying from']";
  private departurePlaceOption = "(//ul[@aria-label='Flying from']//li)[2]";
  private destinationPlaceInput = "//input[@placeholder='Flying to']";
  private destinationPlaceOption = "(//ul[@aria-label='Flying to']//li)[2]";

  async set(from: string, to: string) {
    await this.page.fill(this.departurePlaceInput, from);
    await this.page.click(this.departurePlaceOption);
    await this.page.fill(this.destinationPlaceInput, to);
    await this.page.click(this.destinationPlaceOption);
  }

  stayingAt(to: string) {
    return this.page.locator("//input[@id='textInput' and contains(@value, '${to}')]");
  }

  // async stayAtSync(to: string) {
  //   await expect(this.stayingAt(to)).toContain(to);
  // }
}