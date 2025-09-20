/* 
Loads the website: https://careers.osapiens.com/
Prints the number of open jobs
Checks and fails the test if none of the job titles contains “Quality”
Add inline comments which state ideas on how to improve the test
*/

import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';

//Loads variables in .env file into process.env at runtime
dotenv.config();

const app_url = process.env.URL || 'https://careers.osapiens.com/';

test.describe('Osapiens Assignment', () => {

    /*
    //this step runs before each 
    test.beforeEach(async ({ page }) => {
        await page.goto(app_url);
    });
    */

    test('Load careers page, print job numbers and check titles', async ({ page }) => {

        /* Best practice: We can introduce page object model to store the reusable elements in a different class / file*/
        // element declaration to make the variables accessible at individual test level
        const parentDiv = page.locator('div.careers-hero-block__content');
        const table = page.locator('.rt-table');
        const rows = table.locator('.rt-tbody .rt-tr-group');


        await test.step('Load the page', async() => {
            /* Best practice: We can centralise network intercepts as helpers and import them to the tests */
            //introducing network intercept to ensure the open position responses are rendered
            const [response] = await Promise.all([
                page.waitForResponse(resp =>
                resp.url().startsWith('https://careers.osapiens.com/postings.json') &&
                resp.request().method() === 'GET'
                ),
                page.goto(app_url)
            ]);
        });

        await test.step('Print number of open jobs', async() => {

            /* 
            Best Practice: The below code can be moved completely to a reusable function
            as the elements are static. We can also move the button clicks and element operations
            to a function and import those to another function to define the flows
            */            
             await page.waitForLoadState('domcontentloaded'); 

            // wait for button to load
            const externalButton = parentDiv.locator('a.external-button');
            await externalButton.waitFor({ state: 'visible', timeout: 10000 });
            // click on "View Jobs" button to scroll to open positions
            // since the click triggers a navigation scroll, dom gets heavy loaded
            await Promise.all([
                externalButton.click(),
                page.waitForLoadState('domcontentloaded')
            ]);

            //wait for table containing the job list
            await table.waitFor({ state: 'attached', timeout: 20000 });
            await table.waitFor({ state: 'visible', timeout: 20000 });

            //wait for rows
            await expect(rows.first()).toBeVisible({ timeout: 10000 });

            // get the jobs count
            const jobs_count = await rows.count()
            console.log(`Total jobs listed in the page: ${jobs_count}`)
        });

        await test.step('Check and fail if job titles does not contain "Quality"', async() => {
            /* 
            Best Practice: The below flow can be moved to a reusable function with parameterization
            Now we check for "Quality". When we parameterize the function, the test could be scaled up
            to check any other text other than "Quality". This gives a robostness to the validations
            */
            const jobs_count = await rows.count()
            const job_title_array = []
            
            // looping through all the job titles to assert for text "Quality"
            for (let i = 0; i < jobs_count; i++) {
                const row = rows.nth(i);

                // only the first cell inside this entire jobs row
                // this is the row that contains Job Title
                const job = row.locator('.rt-td').first();

                // fetches job title text and store it in array[]
                const job_title = await job.innerText();
                job_title_array.push(job_title)
            }

            console.log(job_title_array)

            // assertion inside the array to check for text "Quality"
            const assert_quality = job_title_array.some(title =>
                title.toLowerCase().includes('quality')
            );

            expect(assert_quality, `❌ None of the job titles contains "Quality". Found: ${job_title_array}`).toBeTruthy();

            /* 
            The improvements on the tests would be to introduce - 
            01. Reusability to a maximum extent
            02. Optimising the performance of the tests
            03. Add consoles and assertions wherever applicable
            04. Reduce flakiness by explicitly waiting for page and element loads (This helps to check the performance of the page as well.)
            05. Add more of negative validations and edge case validations to ensure the system doesn't break in unexpected conditions
            06. Add more tests for Backend checks and responses to ensure error handling is properly ensured during unexpected conditions
            07. Add traceability to the tests to make sure we address all the acceptance criteria including the negative tests
            08. Run tests for multiple / diversified data sets and ensure edge cases are handled
            09. Clear comments / explanation snippets on the logics so that people taking up the code after a person has a clear idea about what the code snippet does
            10. Modularize the flows to reusable functions so that future maintainability is ensured
            */
        })
    });
})