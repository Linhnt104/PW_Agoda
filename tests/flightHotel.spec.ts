import { test, expect } from '@playwright/test';
import FlightHotel from '../pages/FlightHotel/FlightHotel';
import { TripType } from '../pages/FlightHotel/components/TripTypeSelector';
import { CabinClass } from '../pages/FlightHotel/components/CabinClassSelector';


test('search flight and hotel successfully', async ({ page }) => {
  const flightHotel = new FlightHotel(page);

  await page.goto('https://www.agoda.com/packages?ds=Npwe12GzecT%2B1u0c');
  
  await flightHotel.triptype.select(TripType.ROUND_TRIP);
  await flightHotel.cabinClass.select(CabinClass.FIRST);
  await flightHotel.location.set('HAN', 'DAD');
  
  // Kiểm tra hoặc xác nhận địa điểm đến
  await expect(flightHotel.location.stayingAt('DAD')).toBeVisible();
  
  // Chọn ngày đi và ngày về (tháng 4 năm 2026)
  await flightHotel.datePicker.selectDateRange('2026-04-07', '2026-04-10');
  
  await flightHotel.passenger.set();
  await flightHotel.searchBtn.search();
});