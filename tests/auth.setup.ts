// tests/auth.setup.ts
import { test as setup, expect } from '@playwright/test';
import CreateAccount from '../pages/Account/CreateAccount';
setup('authenticate via Google', async ({ page }) => {
  const createAccount = new CreateAccount(page);
  // Truy cập trang login
  await page.goto('https://www.agoda.com/?site_id=1922896&tag=7adbeb35-4108-414c-9559-32893b4cdfe5&gad_source=1&gad_campaignid=21035032449&gbraid=0AAAAAD-GdVlvy1Dvez-2EVZzvsM1C1eiz&device=c&network=g&adid=695824184347&rand=15409189975746209735&aud=kwd-2230651387&gclid=Cj0KCQjwp7jOBhDGARIsABe7C4fuwsWb_hPM8NPH99P5LvWdWSZejENaOoVx2Kw9ZL7uccycRWkVRtYaAj8fEALw_wcB&checkIn=2025-05-22&checkOut=2025-05-23&adults=2&rooms=1&pslc=1&ds=hYDTdHWmjnTP%2Bhif');

  // Chọn đăng nhập bằng Google
  await page.click();

  // Giả sử Google login mở popup
  await page.fill('input[type="email"]', process.env.GOOGLE_EMAIL!);
  await page.click('button:has-text("Next")');
  await page.fill('input[type="password"]', process.env.GOOGLE_PASSWORD!);
  await page.click('button:has-text("Next")');

  // Chờ xác thực thành công
  await page.waitForURL('https://your-app.com/dashboard');

  // Lưu lại trạng thái đăng nhập
  await page.context().storageState({ path: 'storage/google.json' });
});