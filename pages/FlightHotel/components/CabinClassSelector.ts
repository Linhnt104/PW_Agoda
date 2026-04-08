import { Page } from '@playwright/test';

export enum CabinClass {
  ECONOMY = 'Economy',
  PREMIUM = 'Premium economy',
  BUSINESS = 'Business',
  FIRST = 'First',
}

export class CabinClassSelector {
  constructor(private page: Page) {}

  async select(cabin: CabinClass) {
    // Click vào button hiển thị hạng ghế hiện tại (sử dụng Regex để khớp với các hạng ghế)
    await this.page.getByRole('button', { name: /Economy|Premium economy|Business|First/ }).click();
    
    // Click vào hạng ghế cụ thể được truyền vào từ enum
    await this.page.getByText(cabin).click();
  }
}