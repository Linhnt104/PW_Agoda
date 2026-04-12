import { test, expect, Page, Locator } from '@playwright/test';

export class TodayDeals {
  readonly page: Page;
  private todayDealsLink : Locator;
  constructor(page: Page) {
    this.page = page;
    this.todayDealsLink = page.locator("//a[text()=\"Today's deals\"]");
  }

  
  private get titleTodayDeals() {
    return this.page.locator("//h2[text()=\"Today's deals\"]");
  }

  async goToTodayDealsPage() {
    await this.todayDealsLink.click();
    await expect(this.titleTodayDeals).toBeVisible();
  }

  // Lấy toàn bộ filter item bên trái (Applicable Products + Deals)
  private get filterItems() {
    return this.page.locator("//div[@data-element-name='deals-filter-item']");
  }

  private get dealCards() {
    return this.page.locator("//div[@data-element-name='deals-card']");
  }

  // Verify filter result
  async verifyFilterResult() {
    const totalFilters = await this.filterItems.count();

    for (let a = 0; a < totalFilters; a++) {
      const filterItem = this.filterItems.nth(a);
      const checkbox = filterItem.locator("input[type='checkbox']");
      const text = await filterItem.textContent();

      if (!text) continue;

      // Extract số trong ngoặc (x)
      const match = text.match(/\((\d+)\)/);
      if (!match) continue;

      const count = Number(match[1]);

      // CASE 1: (0) -> checkbox disabled
      if (count === 0) {
        await expect(checkbox).toBeDisabled();
        continue;
      }

      // CASE 2: (>0) -> checkbox enabled
      await expect(checkbox).toBeEnabled();

      // Click checkbox
      await checkbox.check();

      // Verify number of deal cards on the right
      await expect(this.dealCards).toHaveCount(count);

      // Uncheck để tránh ảnh hưởng filter khác
      await checkbox.uncheck();
    }
  }
}