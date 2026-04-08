import { test, Page } from '@playwright/test';

export default class CreateAccount {
    readonly page: Page;
    

    constructor(page: Page) {
        this.page = page;
    }
}