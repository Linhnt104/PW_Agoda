import { test, Page } from '@playwright/test';

export default class CreateAccount {
    readonly page: Page;
    private createAccountBtn = "//button//span[text()='Create account']";
    private signInWithGg = "//p[text()='Sign in with Google']";
    private emailTxtbox = "//input[@aria-label='Email or phone']";
    private nextBtn = "//button//span[text()='Next']";
    private passwordTxtbox = "//input[@aria-label='Enter your password']";



    constructor(page: Page) {
        this.page = page;
    }
}