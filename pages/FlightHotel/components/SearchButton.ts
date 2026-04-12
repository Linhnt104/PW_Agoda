import { expect, Page, Locator } from '@playwright/test';

export class SearchButton {
  constructor(private page: Page) {}

  private get searchPageReactRoot() {
    return this.page.locator("//div[@id='searchPageReactRoot']");
  }
  private get searchBtn() {
    return this.page.locator("//button//span[text()='SEARCH FLIGHT + HOTEL']");
  }

  async search() {
    // Click vào nút tìm kiếm combo Flight + Hotel
    await this.searchBtn.click();
    
    // Đợi 5 giây để trang kết quả tải (Hard wait)
    await this.page.waitForLoadState('networkidle');
    
    // Kiểm tra xem element chứa kết quả tìm kiếm đã hiển thị chưa
    await expect(this.searchPageReactRoot).toBeVisible();
  }
}