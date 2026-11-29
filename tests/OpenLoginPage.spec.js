const { test, expect } = require('@playwright/test');

/**
 *      Difference between the core Playwright package and the Playwright test runner package.
 *      The core Playwright package - provides the api to launch browsers, navigate pages, and interact with elements.
 * 
 *      Playwright Test includes everything in the core library, plus a built-in test runner (test()), auto-retrying, 
 *      web-first assertions (expect()), browser fixtures, debugging tools like the Trace Viewer and HTML reports.
 */

test('Verify Heading, Email textbox and Sign In button are present on the EventHub login page', async ({ page }) => {

    // Navigating to the website
    await page.goto('https://eventhub.rahulshettyacademy.com');

    // Locating the header element
    const headingLabelLocator = page.getByRole('heading', { name: 'Sign in to EventHub', exact: true })

    // Expects page to have a heading with the name of Sign in to EventHub.
    await expect(headingLabelLocator).toBeVisible()

    // Locating the Email textbox using the placeholder attribute
    const emailTextboxLocator = page.getByPlaceholder('you@email.com');
    // Assertion to check that the email textbox is visible
    await expect(emailTextboxLocator).toBeVisible();

    // Locating the Sign In button
    const signButtonLocator = page.getByRole('button', { name: 'Sign In', exact: true })
    // Assertion to check that the Sign in button is visible
    await expect(signButtonLocator).toBeVisible()

})

test('Verify URL and Password field are present on the EventHub login page', async ({ page }) => {

    // Navigating to the website
    await page.goto('https://eventhub.rahulshettyacademy.com');

    // Checking the Sign in to EventHub heading is still visible.
    // Locating the header element
    const headingLabelLocator = page.getByRole('heading', { name: 'Sign in to EventHub', exact: true })

    // Expects page to have a heading with the name of Sign in to EventHub.
    await expect(headingLabelLocator).toBeVisible()

    // Validating the website page title is correct.
    await expect(page).toHaveTitle('EventHub — Discover & Book Events');

    // Validating the URL is correct.
    await expect(page).toHaveURL(/login/)

    // Locating the password textbox element
    const passwordTextboxLocator = page.getByLabel('Password');
    await expect(passwordTextboxLocator).toBeVisible()

})