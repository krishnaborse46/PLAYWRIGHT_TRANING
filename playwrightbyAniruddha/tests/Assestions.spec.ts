/**
 * expect is method handle all the assestion 
 * 1)General assestion-non retrying assestion
 * 2)Locator Assestion-trtryting assestiopn 
 * .toBeTruthy-check confd to be true or postive 
 * 
 */
import { test, expect, chromium } from "@playwright/test";
import { downloadFile, uploadFile } from "./../PageModel/ActionsMethods";

test("New Page example", async ({ page ,context}) => {
  await page.goto("https://the-internet.herokuapp.com/");//goto also do same method 

const text= await page.locator("#content h2").textContent();
  console.log(text);

  expect(text).toBe('Available Example')//general assestions this are also called non retrying assestions 
  if(text=='Available Example')
  {
    //assertion pass
  }
  else{
    //assestion fail
  }
 expect(text).toBeFalsy();

 expect(text).toBe('Available Example');
 

  
})
//2 locator assestion
test.only ("check and uncheck example", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/");
  await page.locator("[href='/checkboxes']").click();
  const locator=page.locator("#checkboxes input").nth(0)
  await page.locator("#checkboxes input").nth(0)
  expect(await locator.isChecked()).toBeFalsy();//locator assestion ,autoretry assestion 
  await page.locator("#checkboxes input").nth(0).uncheck();
});

