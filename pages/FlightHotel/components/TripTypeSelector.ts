import { Page, Locator } from '@playwright/test';

export enum TripType {
  ONE_WAY = 'one-way',
  ROUND_TRIP = 'round-trip',
}

export class TripTypeSelector {
  readonly page: Page;
  private triptypeDropdown: Locator;
  constructor(page: Page) {
    this.page = page;
    this.triptypeDropdown = page.locator("//button[@label='Round-trip']");

  }

  triptypeOption(type: TripType) {
    return this.page.locator(`//div[@data-component='${type}']`);
  }

  async select(type: TripType) {
    await this.triptypeDropdown.click();
    await this.triptypeOption(type).click();
  }
}