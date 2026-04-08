import { test, expect, Page } from '@playwright/test';

export class Searchtraveltips {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  private get searchInput() {
    return this.page.locator("//div[@id='app']//input[@placeholder='Explore country, city guides']");
  }

  private get topTravelTipsText() {
    return this.page.locator("//h2[contains(., 'Top Travel Tips')]");
  }

  private get cardsTopTips() {
    return this.page.locator("a[href*='/travel-tips/']");
  }

  private get searchResult() {
    return this.page.locator("//div[@class='ltv-flex ltv-flex-col']");
  }

  async verifyTopTravelTips() {
    await expect(this.topTravelTipsText).toBeVisible();
    await expect(this.cardsTopTips).toHaveCount(3);

    for (let i = 0; i < 3; i++) {
      const card = this.cardsTopTips.nth(i);
      
      // Kiểm tra ảnh (IMG)
      const image = card.locator("img");
      await expect(image).toBeVisible();

      // Kiểm tra tiêu đề (TITLE)
      const title = card.locator("p");
      await expect(title).toBeVisible();

      // Kiểm tra tài khoản (ACCOUNT)
      const account = card.locator("span:has-text('@')");
      await expect(account).toBeVisible();

      // Kiểm tra ngày đăng (PUBLISHED DATE) - Sử dụng Regex để nhận diện định dạng ngày
      const publishedDate = card.locator("span", { hasText: /\d{1,2}, \d{4}|\d{4}/ });
      await expect(publishedDate).toBeVisible();
    }
  }

  async searchTravelTips(keyword: string) {
    await this.page.fill(this.searchInput, keyword);
    
    // Đoạn code xử lý kết quả search (đang viết dở ở cuối ảnh)
    for (let j = 0; j < 3; j++) {
      const card = this.searchResult.nth(j);
      // Tiếp tục các bước kiểm tra card ở đây...
    }
  }
}