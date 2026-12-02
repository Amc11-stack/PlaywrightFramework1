
import { LoginPage } from "../pages/LoginPage.js"

import { test,expect } from "../fixtures/BaseFixture.spec.js";


test("Login To Application With Valid Credentials",async function ({LgPage}) 
{
    await LgPage.goto("/login")

  

    await LgPage.loginToApplication("admin@email.com","admin@123");

    await LgPage.assertUrlNotContains(/login/);

})