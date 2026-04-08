import { Page, Locator } from '@playwright/test';
import { TrainsTab } from './tabs/TrainsTab';

export class TransportMenu {
  readonly page: Page;

  private get menu() {
    return this.page.locator("//span[text('Transport']");
  }

  private trainsOption = "//span[text('Trains']";

  constructor(page: Page) {
    this.page = page;
  }

  async open() {
    await this.menu.hover();
  }

  async select(option: TransportOption) {
    await this.page.click(this.trainsOption);
  }
}

export enum TransportOption {
  Flights = 'Flights',
  Buses = 'Buses',
  Trains = 'Trains',
  Ferries = 'Ferries',
  AirportTransfer = 'Airport transfer',
  CarRental = 'Car rentals',
}