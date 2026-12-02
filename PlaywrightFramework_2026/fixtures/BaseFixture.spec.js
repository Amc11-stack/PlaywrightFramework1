
import {test as Base,expect} from '@playwright/test'

import {LoginPage} from '../pages/LoginPage.js'
import { CoursePage } from '../pages/CoursePage.js';


/**
 * @typedef {Object} BaseFixture
 * @property {import('../pages/LoginPage.js').LoginPage} LgPage
 * @property {import('../pages/CoursePage.js').CoursePage} crsPage
 */



/** @type {import('@playwright/test').TestType<BaseFixture, {}>} */  
const test=Base.extend({

    LgPage:  async({page},use)=>{

       const lg=   new LoginPage(page);

      await use(lg);

      },
    
      crsPage:  async({page},use)=>{

       const crs=   new CoursePage(page);

      await use(crs);

      console.log("course created");
      

      }



})

export {test,expect}



