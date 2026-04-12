import {test, Page, expect, Locator} from '@playwright/test';

export default class ActivitiesPage{
    readonly page: Page;
    private activitiesTab: Locator;
    private activitySeachbox: Locator;
    private selectActivity: Locator;
    private searchBtn: Locator;
    constructor(page: Page){
        this.page = page; 
        this.activitiesTab = page.locator("//h6[text()='Activities']");
        this.activitySeachbox = page.locator("//input[@placeholder='Search cities or things to do']");
        this.selectActivity = page.locator("(//ul[@aria-label='Search cities or things to do']//li)[1]");
        this.searchBtn = page.locator("//button//span[text()='SEARCH']");
    }    

    private get activitiesSearchPage(): Locator {
        return this.page.locator("//div[@data-testid='activities-search-page']");
    }

    async searchActivities(): Promise<void>{
        await this.activitiesTab.click();
        await this.activitySeachbox.click();
        await this.selectActivity.click();
        await this.searchBtn.click();
        await expect(this.activitiesSearchPage).toBeVisible();
    }

}