import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  timeout: 180000,  //max allocated to test
  testDir: './tests', ///from where to pick test files 
  /* Run tests in files in parallel */
  fullyParallel: true,   //flase will run sequencial 
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI, //false the test.only will run and true no error for test.only 
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,  //2 core keep 2 only 
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  //reporter: 'html', //list{open:always on-failure, outputfolder:'./',['junit',{outputfiles"}]} 
  reporter:[
    ["list"],
    ["html", { open: "on-failure" }],
    ["junit", { outputFile: "./my-reports/junit.xml" }],
    ["allure-playwright"]
  ],  //this is geenrate allure report 

  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('/')`. */
    // baseURL: 'http://127.0.0.1:3000', page we want applicaton 

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on',//'on-first-retry',//find the where the failure was  on,off,'off' | 'on' | 'retain-on-failure' | 'on-first-retry' | 'on-all-retries' | 'retain-on-first-failure';
    //npx playwright show-trace <zip> present in data folder
    //npx playwright show-trace D:\playwrite\PLAYWRIGHT_TRANING\playwrightbyAniruddha\Report_Mine\Assestions-check-and-uncheck-example\trace.zip 
    
    browserName:"chromium",//firefox 
    //channel:'chrome','msedge,chrome-beta,msedge-dev,meedge-beta 
    headless:false,
    screenshot:"on",  //on,off on-first-failure, only-on-failure 
    video:'on'  //size{width:1920,height:1080}, mode -only-on-failure 
    //viewport : {width:1920,height:1080}//specify the screen size 

    //launchoption 

  },
  outputDir:'Report_Mine',

  /* Configure projects for major browsers */
  /*projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
/*
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },

    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },*/

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  //],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://127.0.0.1:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
