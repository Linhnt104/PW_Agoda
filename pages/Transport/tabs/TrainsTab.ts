import { test, expect, Page, Locator } from "@playwright/test";

export class TrainsTab {
  readonly page: Page;
  private departureTrainLocator: Locator;
  private destinationTrainLocator: Locator;
  private startDateTrainLocator: Locator;
  private startDateOptionLocator: Locator;
  private returnDateOptionLocator: Locator;
  private doneBtnDatePickerLocator: Locator;
  private findTicketsBtnLocator: Locator; 
  constructor(page: Page) {
    this.page = page;
    this.departureTrainLocator = page.locator("//div[@data-qa='search-form-from-field']");
    this.destinationTrainLocator = page.locator("//div[@data-qa='search-form-to-field']");
    this.startDateTrainLocator = page.locator("//div[@data-analytics='datepicker-departure-date-input']");
    this.startDateOptionLocator = page.locator("//div[@data-qa='day(2026-04-14)']");
    this.returnDateOptionLocator = page.locator("//div[@data-qa='day(2026-04-18)']");
    this.doneBtnDatePickerLocator = page.locator("//button[text()='Done']");
    this.findTicketsBtnLocator = page.locator("//button[text()='Find Tickets']");
  }


  // book a train
}