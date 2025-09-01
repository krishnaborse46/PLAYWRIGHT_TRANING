//check visibile stable receives evenets enabled editeable  check doc of playwrite online 

/* this are 4 options avaiable for click and more

button ?:
clickcoutn
delay 
force


presssequentailly wait sec specifed and n fill char by char,replicate human typing 
and fill - at time fill  clear preexting text 

checque box

check and click diff
clcik will not borther if check is chequeor not still it will click

check/unchecque will to cheque present state and it cheque no option will performed,.

option
select hrml shoueld have select elemtn 

#dropdown

https://the-internet.herokuapp.com/dropdown
selectOptions value or lablel or index

value -1 label =optin 1 index =1

Frames and Iframes 

I fram in html page within html paghe 

create frame locator first \

nested frtame 
f1=page.framelocator(page)
 f2= f1.framelocator (pages)
 f2.locator 

 use framwelocator 


 //upload functionaly 
 //when buttomn choose file on f input type


 set input files we can pass multiple file paths 
 This file from annidurrdha 
*/ 
import { test, expect, chromium } from "@playwright/test";
import { downloadFile, uploadFile } from "./../PageModel/ActionsMethods";
/**
 * click
 *    button?: "left" | "right" | "middle" | undefined;: Which button do I need to use
    clickCount?: number | undefined; How many clicks you want to perform.
    delay?: number | undefined; by how ms or second you want to click on element.
    force?: boolean | undefined; : true then Auto checks disabled.
    modifiers?: ("Alt" | "Control" | "ControlOrMeta" | "Meta" | "Shift")[] | undefined;
    noWaitAfter?: boolean | undefined;
    position?: {
        x: number;
        y: number;
    } | undefined;
    timeout?: number | undefined;
    trial?: boolean | undefined;
 * fill and presssequentially
        fill() : Html which is of type input , textarea then we use fill(), just of copy paste, it clears the pre-existing text
        pressSequentially() : it works on any html elemen type, itt replicate human typing ,it will not clear the text , 
 * checkbox and radio    
 * frames
 * upload files
 * download files
 * javascript popups
 * hover
 * textcontext()
 * New Page
 * Basic Authenciation
 * Drag and Drop
 * select options
 */

test("click action example", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/");
  await page.locator("[href='/login']").click();
});

test("Fill and press sequentially action example", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/");
  await page.locator("[href='/login']").click();
  await page.locator("#username").fill("tomsmith");
  await page.locator("#password").fill("SuperSecretPassword!");
});

test("check and uncheck example", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/");
  await page.locator("[href='/checkboxes']").click();
  await page.locator("#checkboxes input").nth(0).check();
  await page.locator("#checkboxes input").nth(0).uncheck();
});

test("Select action", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/");
  await page.locator('[href="/dropdown"]').click();
  //select html element
  await page.locator("#dropdown").selectOption({ value: "1" });
  await page.locator("#dropdown").selectOption({ label: "Option 2" });
  await page.locator("#dropdown").selectOption({ index: 1 });
});

test("single frames", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/");
  await page.locator('[href="/frames"]').click();
  await page.locator('[href="/iframe"]').click();
  const frameLocator = await page.frameLocator("#mce_0_ifr");
  await expect(frameLocator.locator("#tinymce")).toBeVisible();
});

test("nested frames", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/");
  await page.locator('[href="/frames"]').click();
  await page.locator('[href="/nested_frames"]').click();
  const topFrame = await page.frameLocator('[name="frame-top"]');
  const rightFrame = await topFrame.frameLocator('[name="frame-right"]');
  await expect(
    rightFrame.locator("//body[contains(text(),'RIGHT')]")
  ).toBeVisible();
});

test("upload files", async ({ page }) => {
  //button which chooses the file is of input type
  await page.goto("https://the-internet.herokuapp.com/");
  await page.locator('[href="/upload"]').click();
  await page
    .locator("#file-upload")
    .setInputFiles(
      "C:/Users/adonge2d/source/repos/PlaywrightTrainingBatchJun25WE/PlaywrightTrainingBatchJun25WE/PlaywrightTraining/uploadFolder/CSS_Locators_Detailed.pdf"
    );
});

test("upload files using File Chooser event", async ({ page }) => {
  //When ever the element that chooses the file in not an Input Type
  await page.goto("https://the-internet.herokuapp.com/");
  await page.locator('[href="/upload"]').click();
  //await uploadFile(page,"#file-upload","./../PlaywrightTraining/uploadFolder/CSS_Locators_Detailed.pdf");
  const fileChooserEvent = page.waitForEvent("filechooser");
  await page.locator("#file-upload").click();
  const fileChooser = await fileChooserEvent;
  await fileChooser.setFiles(
    "./../PlaywrightTraining/uploadFolder/CSS_Locators_Detailed.pdf"
  );
});

test("Download file example", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/");
  await page.locator('[href="/download"]').click();
  await downloadFile(page, '[href="download/1.jpg"]');
});

test("Alert handling ", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/");
  await page.locator('[href="/javascript_alerts"]').click();
  page.on("dialog", (dialog) => {
    console.log(dialog.message());
    dialog.accept();
  });
  await page.locator('[onclick="jsAlert()"]').click();
  await expect(page.locator("#result")).toHaveText(
    "You successfully clicked an alert"
  );
});

test("JS Confirm popup handling and click Ok ", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/");
  await page.locator('[href="/javascript_alerts"]').click();
  page.on("dialog", async (dialog) => {
    console.log(dialog.message());
    await dialog.accept();
  });
  await page.locator('[onclick="jsConfirm()"]').click();
  await expect(page.locator("#result")).toHaveText("You clicked: Ok");
});

test("JS Confirm popup handling and click Cancel ", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/");
  await page.locator('[href="/javascript_alerts"]').click();
  page.on("dialog", async (dialog) => {
    console.log(dialog.message());
    await dialog.dismiss();
  });
  await page.locator('[onclick="jsConfirm()"]').click();
  await expect(page.locator("#result")).toHaveText("You clicked: Cancel");
});

test("JS Prompt popup handling and click Ok ", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/");
  await page.locator('[href="/javascript_alerts"]').click();//page is handling the context 
  page.on("dialog", async (dialog) => {
    console.log(dialog.message());
    await page.waitForTimeout(5000);
    await dialog.accept("This is a prompt");
  });
  await page.locator('[onclick="jsPrompt()"]').click();
  await expect(page.locator("#result")).toHaveText(
    "You entered: This is a prompt"
  );
});

test("New Page example11", async ({ page ,context}) => {
  await page.goto("https://the-internet.herokuapp.com/");
  await page.locator('[href="/windows"]').click();
  const newPageEvent = context.waitForEvent('page');//context is handling event
  await page.locator('[href="/windows/new"]').click(); 
  const newPage = await newPageEvent;
  await expect(newPage.locator('.example h3')).toHaveText('New Window');
  await expect(page.locator(".example h3")).toHaveText("Opening a new window")
  //no need to used 
  page.goBack();
      await expect(page).toHaveTitle(/The Internet/);

});


//fixtures 3 browser context and page -inported they are initialed 17-Aug-2025

test("broseer to page exopamoke",async({page,context})=>
{

})
test("browser to page Example",async()=>
{
const browser=await chromium.launch();
const context =await browser.newContext();
const page=await context.newPage();

  await page.goto("https://the-internet.herokuapp.com/");
  
})
//hadnlin auth i2 type in cong file and page file 

/*confg add httpcredentails: {
usename:
passwprd}*/
/*
test("browser to page Example",async()=>({context})=>

    {
const context = await browser.newContext({httpCredentails:{username:'admin',passwprd:'admin'})
    })
*/
    //dragto ,ethod drag and drop to locator
    //Hovers  ==========================================================================================================================
   // 23- aug text content try automation exercise website for practice 
   //https://www.automationexercise.com/
test("New Page example1", async ({ page ,context}) => {
  await page.goto("https://the-internet.herokuapp.com/");//goto also do same method 
  await page.waitForLoadState('load')//3
  await page.waitForTimeout(3000);//1 
    const locator= page.locator("#content h2");
await locator.waitFor({state:'visible'});//2

  const text= await page.locator("#content h2").textContent();
  console.log(text);
})

//wait in playwright 
//1)Auto wait -playwright goes and check if element is ready to perform action
//click- visible , enable, event, interactable a;; ready check by auto wait 
//auto wait vs action ability 

/*1)waitfortimeout- i thread .slepp in java 

//broser engine onst checkbox= document.queryselector ('[href="/checkbox"]').click()
2)waitfor -applied on liocator -attached detched visible and hidden 
waitfor is used at locator level

Attache:element is presetnt 
detach: element is not in dom 
visible element is visible on html page 
hidden : invisible on html page 
await locator=waitFor({state:'visible'})

 *3WaitforState
 waitforpageload- page level 
onlyy one state at a time 
 1. documnetLoaded: DOM is ready
 2 load : resource and page element loade don page 
 3 networkidel: all network action and completed it wait for that or api any thing related to network 
 */

