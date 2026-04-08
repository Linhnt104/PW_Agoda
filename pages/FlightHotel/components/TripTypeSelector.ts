import { Page } from '@playwright/test';

export enum TripType {
  ONE_WAY = 'one-way',
  ROUND_TRIP = 'round-trip',
}

export class TripTypeSelector {
  constructor(private page: Page) {}

  private triptypeDropdown = "//button[@label='Round-trip']";

  triptypeOption(type: TripType) {
    return this.page.locator("//div[@data-component='${type}']");
  }

  async select(type: TripType) {
    await this.page.click(this.triptypeDropdown);
    await this.triptypeOption(type).click();
  }
}