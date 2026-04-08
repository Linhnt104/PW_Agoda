import { expect, Page, Locator } from '@playwright/test';

export class DatePickerSelector {
  readonly page: Page;
  constructor(page: Page) {
    this.page = page;
  }

  // Date options
  private departureOption(departureDate: string) {
    return this.page.locator("//div//span[@data-selenium-date='${departureDate}']");
  }

  private returnOption(returnDate: string) {
    return this.page.locator("//div//span[@data-selenium-date='${returnDate}']");
  }

  // flightDepartureDisplay(): Locator { ... }

  async selectDateRange(departureDate: string, returnDate: string) {
    await this.departureOption(departureDate).click();
    await this.returnOption(returnDate).click();
  }
}