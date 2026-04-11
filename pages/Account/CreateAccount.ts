import { test, Page, expect } from '@playwright/test';
import { LoginForm } from '../../types/Login.types';

export default class CreateAccount {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }
    private signInBtn = "//span[text()='Sign in']";
    private signInWithGgBtn = "//p[text()='Sign in with Google']";
    private inputEmail = "//input[@type='email']";
    private inputPassword = "//input[@type='password']";
    private nextBtn = "//span[text()='Next']";
    private continueBtn = "//span[text()='Continue']";
    private selectAnotherAcc = "//div[text()='Use another account']";
    private get userMenu(){
        return this.page.locator("//div[@data-element-name='user-menu']");
    }

    async createAccSuccessfully(userInfo: LoginForm): Promise<void>{
        await this.page.goto('https://www.agoda.com/?site_id=1922896&tag=7adbeb35-4108-414c-9559-32893b4cdfe5&gad_source=1&gad_campaignid=21035032449&gbraid=0AAAAAD-GdVlvy1Dvez-2EVZzvsM1C1eiz&device=c&network=g&adid=695824184347&rand=15409189975746209735&aud=kwd-2230651387&gclid=Cj0KCQjwp7jOBhDGARIsABe7C4fuwsWb_hPM8NPH99P5LvWdWSZejENaOoVx2Kw9ZL7uccycRWkVRtYaAj8fEALw_wcB&checkIn=2025-05-22&checkOut=2025-05-23&adults=2&rooms=1&pslc=1&ds=hYDTdHWmjnTP%2Bhif');

        // Chọn đăng nhập bằng Google
        await this.page.click(this.signInBtn);
        const frameLocatorElement = this.page.frameLocator("//iframe[@title='Universal login']");
        // Giả sử Google login mở popup
        const [popup] = await Promise.all([
            this.page.waitForEvent('popup'),
            frameLocatorElement.locator(this.signInWithGgBtn).click()
        ]);
    
        // Chờ popup load xong
        await popup.waitForLoadState('networkidle');
        
        // Thao tác trên popup thay vì this.page
        await popup.fill(this.inputEmail, userInfo.email);
        await popup.click(this.nextBtn);
        await popup.fill(this.inputPassword, userInfo.password);
        await popup.click(this.nextBtn);
        
        // Chờ popup đóng và quay về trang chính
        await popup.waitForEvent('close');
        
        // Kiểm tra đăng nhập thành công trên trang chính
        await expect(this.userMenu).toBeVisible();
            
    }

    
}