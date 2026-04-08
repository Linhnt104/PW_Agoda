import {test, Page, expect, Locator} from '@playwright/test';

export default class ActivitiesPage{
    readonly page: Page;
    private activitiesTab = "//h6[text()='Activities']";
    private activitySeachbox = "//input[@placeholder='Search cities or things to do']";
    private selectActivity = "(//ul[@aria-label='Search cities or things to do']//li)[1]";
    private searchBtn = "//button//span[text()='SEARCH']";
    
    constructor(page: Page){
        this.page = page;    
        
    }

    private get activitiesSearchPage(): Locator {
        return this.page.locator("//div[@data-testid='activities-search-page']");
    }

    async searchActivities(): Promise<void>{
        await this.page.click(this.activitiesTab);
        await this.page.click(this.activitySeachbox);
        await this.page.click(this.selectActivity);
        await this.page.click(this.searchBtn);
        await expect(this.activitiesSearchPage.isVisible);
    }

}