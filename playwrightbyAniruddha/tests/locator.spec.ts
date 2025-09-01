import {test, expect} from '@playwright/test'
import { downloadFile, uploadFile } from "./../PageModel/ActionsMethods";
//test expect name export and imports 
/**
 * 			Locate by role
			Locate by label
			Locate by placeholder
			Locate by text
			Locate by alt text
			Locate by title
			Locate by test id
            Locate by CSS or XPath
 */

            test('GetByRole example',async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/");
    await page.getByRole('link',{name: 'Checkboxes'}).click();
    await page.getByRole('checkbox').nth(0).check();
})

test('getBylabel example',async ({page})=>{
    await page.goto("https://the-internet.herokuapp.com/");
    await page.getByRole('link',{name: 'Form Authentication'}).click();
    await page.getByLabel('Username').fill("tomsmith");
})


test('GetByPlaceholder example',async({page})=>{
    await page.goto("https://selectorshub.com/xpath-practice-page/");
    await page.getByPlaceholder("Enter your company").fill("xyz");
})

test('GetByText example', async({page})=>{
        await page.goto("https://the-internet.herokuapp.com/");
    await page.getByText('Form Authentication').click();
})

test('GetByTitle example',async({page})=>{
    await page.goto("https://selectorshub.com/xpath-practice-page/");
    await page.getByTitle("Email").pressSequentially("xyz@xyz.com");
})

test('Locator example',async({page})=>{
    //locator method need either a xpath or css locator
    await page.goto("https://the-internet.herokuapp.com/");
    await page.locator("[href='/login']").click();
})


test('Checkbox',async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/");
    await page.getByRole('link',{name: 'Checkboxes'}).click();
    await page.getByRole('checkbox').nth(0).check();
})

test('Authentication  in TS',async ({page})=>{
    await page.goto("https://the-internet.herokuapp.com/");
    await page.getByRole('link',{name: 'Form Authentication'}).click();
    await page.getByLabel('Username').fill("tomsmith");
})
//Below this are all actions 
//16 aug 2028 upload file -set input tyype text box will having 
//upload file using chooser event -cbutton will be having 
//page model 


//Download 

test('download file',async ({page})=>{
    await page.goto("https://the-internet.herokuapp.com/");
    await page.locator('[href="/download"]').click();

    const downloadfile=page.waitForEvent('download');
    await page.locator('[href="/download"]').click();
    const download= await downloadfile;
    download.saveAs('./Download'+download.suggestedFilename)

    })

//====================== calling donloadFile using Action pagemodel 
test("Download file example", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/");
  await page.locator('[href="/download"]').click();
  await downloadFile(page, '[href="download/1.jpg"]');
});


    //Handle alerts in TS JS 

    //3 types alert confrim and prompt 

    test('alerts1',async ({page})=>{
    await page.goto("https://the-internet.herokuapp.com/");
    await page.locator('[href="/javascript_alerts"]').click();
    page.on('dialog',(dialog)=>{
        console.log(dialog.message());
        dialog.accept();
    })
    await page.locator('[onclick="jsAlert()"]').click();
    })
//do cancel also
    test('confirm alerts',async ({page})=>{
    await page.goto("https://the-internet.herokuapp.com/");
    await page.locator('[href="/javascript_alerts"]').click();
    page.on('dialog',(dialog)=>{
        console.log(dialog.message());
        dialog.accept();
    })
    await page.locator('[onclick="jsConfirm()"]').click();
    await expect(page.locator('#result')).toHaveText('You clicked: Ok')
    })

    test('Prompt  alerts',async ({page})=>{
    await page.goto("https://the-internet.herokuapp.com/");
    await page.locator('[href="/javascript_alerts"]').click();
    page.on('dialog',(dialog)=>{
        console.log(dialog.message());
       // await page.waitForTimeout(5000);
        dialog.accept("this is a prompt");
    })
    await page.locator('[onclick="jsPrompt()"]').click();
    await expect(page.locator('#result')).toHaveText('You entered: this is a prompt')
    })

    test('Multiwindow',async ({page,context})=>{
    await page.goto("https://the-internet.herokuapp.com/");
    await page.locator('[href="/windows"]').click();   //Click on Multiple Windows link 
    const newPageEvent = context.waitForEvent('page')
    await page.locator('[href="/windows/new"]').click();  //click on Click Here link 
    const newPage= await newPageEvent;
    await expect(newPage.locator('.example h3')).toHaveText('New Window'); //find text on the new page 
    page.goBack();
    await expect(page).toHaveTitle(/The Internet/);
     })