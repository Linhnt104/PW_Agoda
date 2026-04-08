import { test, expect, Page } from "@playwright/test";

export class TrainsTab {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  private departureTrain = "//div[@data-qa='search-form-from-field']";
  private destinationTrain = "//div[@data-qa='search-form-to-field']";
  private startDateTrain = "//div[@data-analytics='datepicker-departure-date-input']";
  private startDateOption = "//div[@data-qa='day(2026-04-14)']";
  private returnDateOption = "//div[@data-qa='day(2026-04-18)']";
  private doneBtnDatePicker = "//button[text('Done']";
  private findTicketsBtn = "//button[text('Find Tickets']";

  // book a train
}