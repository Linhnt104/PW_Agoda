import { expect, Page } from '@playwright/test';

export class PassengerRoom {
  constructor(private page: Page) {}

  private adultOption = "//button[@data-element-name='flight-occupancy-adult-increase']";
  private childrenOption = "//button[@data-element-name='flight-occupancy-children-increase']";
  private infantsOption = "//button[@data-element-name='flight-occupancy-infant-increase']";
  private room = "//div[@id='room-occupancy']";
  private selectRoomOption = "//div[@data-selenium='room-option-2']";

  async set() {
    await this.page.click(this.adultOption);
    await this.page.click(this.room);
    await this.page.click(this.selectRoomOption);
  }
}