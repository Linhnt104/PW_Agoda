import { expect, Page, Locator } from '@playwright/test';

export class PassengerRoom {
  readonly page: Page;
  private adultOption: Locator;
  private childrenOption: Locator;
  private infantsOption: Locator
  private room: Locator;
  private selectRoomOption: Locator;
  constructor(page: Page) {
      this.page = page;
      this.adultOption = page.locator("//button[@data-element-name='flight-occupancy-adult-increase']");
      this.childrenOption = page.locator("//button[@data-element-name='flight-occupancy-children-increase']");
      this.infantsOption = page.locator("//button[@data-element-name='flight-occupancy-infant-increase']");
      this.room = page.locator("//div[@id='room-occupancy']");
      this.selectRoomOption = page.locator("//div[@data-selenium='room-option-2']");
  }

  

  async set() {
    await this.adultOption.click();
    await this.childrenOption.click();
    await this.infantsOption.click();
    await this.room.click();
    await this.selectRoomOption.click();
  }
}