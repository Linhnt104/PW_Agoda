import { test, Page } from "@playwright/test";
import CreateAccount from "../pages/Account/CreateAccount";
import { validUserData } from "../test-mapping/Login_Data";


test("login successfully", async ({ page }) => {
  const createAccount = new CreateAccount(page);
  await createAccount.createAccSuccessfully(validUserData);
});