
// import { LoginPage } from "../pages/LoginPage.js"

// import { CoursePage } from "../pages/CoursePage.js";

import { test,expect } from "../fixtures/BaseFixture.spec.js";

import testData from "../testdata/coursecreate.json";



test("Course create",async function ({LgPage,crsPage}) 
{
    await LgPage.goto("/login");

    await LgPage.loginToApplication("admin@email.com","admin@123");

    await LgPage.assertUrlNotContains(/login/);

   await   crsPage.navigateToManageCorces();

   for(let data of testData){

       await crsPage.addnewCourse(data.courseName,data.Description,data.instructor,data.Price,data.catagoryname);

   }

   await crsPage.validateTheProduct(testData[0].courseName);

   await crsPage.removeproductname(testData[0].courseName);

   

   

})