
import { title } from "node:process";
import { BasePage } from "./BasePage";
import { describe } from "node:test";
import { expect } from "@playwright/test";

export class CoursePage extends BasePage{

    
    constructor(page){
      
         super(page);
         this.manageHover=this.locator('.nav-menu-item-manage span');
         this.manageCources=this.getByRole('link',{name:/manage course/});
         this.titlePage=this.locator('.title');
         this.addCourse=this.getByRole('button',{name:'Add New Course'});
         this.chooseFile=this.locator("#thumbnail");
        this.courseName=this.locator('#name');
         this.Description=this.locator('#description');
         this.instructor=this.locator('#instructorNameId');
         this.price=this.locator('#price');
         this.catagory=this.getByRole('button',{name:'Select Category'});
          this.saveButton=this.getByRole('button',{name:'Save'});
          


    }

    async navigateToManageCorces(){
      
        await  this.hover(this.manageHover);
        await this.click(this.manageCources);
        await  this.expectText(this.titlePage,"Manage Courses");

    }

    async addnewCourse(crsName,description,instruction,price,catagryname){

       await this.click(this.addCourse);
       await this.uploadFile(this.chooseFile,"./testdata/Playwright.png");
       await this.fill(this.courseName,crsName);
       await this.fill(this.Description,description);
       await this.fill(this.instructor,instruction);
       await this.fill(this.price,price);
       await this.click(this.catagory);
      const catagory= await this.button(catagryname);
       await this.click(catagory);
       await this.click(this.saveButton);
      
       await  this.page.waitForTimeout(2000);
      await this. page.reload();
      await  this.page.waitForTimeout(3000);



    }

    async validateTheProduct(name){

      let alltexts=  await this.page.locator("table[class*='courses-table']").getByRole('row')
.getByRole('cell').allInnerTexts();

console.log(alltexts);

      expect(alltexts).toContain(name);
          
    }

    async removeproductname(name){
          await this.page.locator("table[class*='courses-table']").getByRole('row')
.filter({hasText:name}).getByRole('button',{name:"Delete"}).click();
         
    }





}