import { test, expect, Page } from '@playwright/test';
import { TripTypeSelector } from './components/TripTypeSelector';
import { CabinClassSelector } from './components/CabinClassSelector';
import { LocationHSelector } from './components/LocationSelector';
import { DatePickerSelector } from './components/DatePickerSelector';
import { PassengerRoom } from './components/PassengerRoom';
import { SearchButton } from './components/SearchButton';


export default class FlightHotel {
  readonly page: Page;
  readonly triptype: TripTypeSelector;
  readonly cabinClass: CabinClassSelector;
  readonly location: LocationHSelector;
  readonly datePicker: DatePickerSelector;
  readonly passenger: PassengerRoom;
  readonly searchBtn: SearchButton;

  constructor(page: Page) {
    this.page = page;
    this.triptype = new TripTypeSelector(page);
    this.cabinClass = new CabinClassSelector(page);
    this.location = new LocationHSelector(page);
    this.datePicker = new DatePickerSelector(page);
    this.passenger = new PassengerRoom(page);
    this.searchBtn = new SearchButton(page);
  }
}