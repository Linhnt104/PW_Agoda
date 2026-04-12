import { Page, Locator } from '@playwright/test';
import { TrainsTab } from './tabs/TrainsTab';

export class TransportMenu {
  readonly page: Page;
  private trainsOption: Locator;
  constructor(page: Page) {
    this.page = page;
    this.trainsOption = page.locator("//span[text()='Trains']");
  }

  private get menu() {
    return this.page.locator("//span[text()='Transport']");
  }

  async open() {
    await this.menu.hover();
  }

  async select() {
    await this.trainsOption.click();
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