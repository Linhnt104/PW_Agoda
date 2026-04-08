import { expect, Page, Locator } from '@playwright/test';

export class SearchButton {
  constructor(private page: Page) {}

  private get searchPageReactRoot() {
    return this.page.locator("//div[@id='searchPageReactRoot']");
  }

  async search() {
    // Click vào nút tìm kiếm combo Flight + Hotel
    await this.page.click("//button//span[text('SEARCH FLIGHT + HOTEL']");
    
    // Đợi 5 giây để trang kết quả tải (Hard wait)
    await this.page.waitForTimeout(5000);
    
    // Kiểm tra xem element chứa kết quả tìm kiếm đã hiển thị chưa
    await expect(this.searchPageReactRoot).toBeVisible();
  }
}