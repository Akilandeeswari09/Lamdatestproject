const { test, expect } = require('@playwright/test');


  // -------------------------------
  // Test Scenario 1: LambdaTest Simple Form Demo Validation
  // -------------------------------

test('LambdaTest Simple Form Demo Validation', async ({ page }) => {

  await page.goto('https://www.lambdatest.com/selenium-playground');
  await page.click('a[href*="simple-form-demo"]');
  await expect(page).toHaveURL(/.*simple-form-demo.*/);
  const message = 'Welcome to LambdaTest';
  await page.fill('input[id="user-message"]', message);
  await page.click("//button[text()='Get Checked Value']");
  const displayedMessage = await page.textContent('#message');
  expect(displayedMessage).toBe(message);
});





test.describe('LambdaTest Selenium Playground Scenarios', () => {
  // -------------------------------
  // Test Scenario 2: Drag & Drop Slider
  // -------------------------------
  test('Drag & Drop Slider to 95', async ({ page }) => {
    await test.step('Navigate to Drag & Drop Sliders', async () => {
    await page.goto('https://www.lambdatest.com/selenium-playground');
    await page.click('a:text("Drag & Drop Sliders")');
    const slider = page.locator('input[type="range"][value="15"]');
    const rangeValue = page.locator('#rangeSuccess');
    while ((await rangeValue.textContent()) !== '95') {
    await slider.press('ArrowRight');
    }
    await expect(rangeValue).toHaveText('95');
    });
  });





  // -------------------------------
  // Test Scenario 3: Input Form Submit
  // -------------------------------
  test('Input Form Submit validation', async ({ page }) => {
    
  await page.goto('https://www.lambdatest.com/selenium-playground/');
  await page.getByRole('link', { name: 'Input Form Submit' }).click();
  await page.getByRole('textbox', { name: 'Name' }).click();
  await page.getByRole('textbox', { name: 'Name' }).fill('Karthick');
  await page.getByRole('textbox', { name: 'Name' }).press('Tab');
  await page.getByRole('textbox', { name: 'Email*' }).fill('karthick@Gmail.com');
  await page.getByRole('textbox', { name: 'Email*' }).press('Tab');
  await page.getByRole('textbox', { name: 'Password*' }).fill('Adhya@83');
  await page.getByRole('textbox', { name: 'Password*' }).press('Tab');
  await page.getByRole('textbox', { name: 'Company' }).fill('CG');
  await page.getByRole('textbox', { name: 'Company' }).press('Tab');
  await page.getByRole('textbox', { name: 'Website' }).fill('WWW.kkakak.com');
  await page.getByRole('textbox', { name: 'Website' }).press('Tab');
  await page.getByRole('combobox').selectOption('IS');
  await page.getByRole('combobox').selectOption('IN');
  await page.getByRole('textbox', { name: 'City', exact: true }).click();
  await page.getByRole('textbox', { name: 'City', exact: true }).fill('Coimbatore');
  await page.getByRole('textbox', { name: 'Address 1' }).click();
  await page.getByRole('textbox', { name: 'Address 1' }).fill('2/8 ');
  await page.getByRole('textbox', { name: 'Address 1' }).press('Tab');
  await page.getByRole('textbox', { name: 'Address 2' }).fill('AAA');
  await page.getByRole('textbox', { name: 'Address 2' }).press('Tab');
  await page.getByRole('textbox', { name: 'City* State*' }).fill('TamilNadu');
  await page.getByRole('textbox', { name: 'City* State*' }).press('Tab');
  await page.getByRole('textbox', { name: 'Zip Code*' }).fill('641668');
  await page.getByRole('button', { name: 'Submit' }).click();
  const successMsg = page.locator('.success-msg');
  await expect(successMsg).toHaveText(/Thanks for contacting us, we will get back to you shortly/i);
    });
  });

