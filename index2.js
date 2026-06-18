//index2.js
import { chromium } from "playwright";

const browser = await chromium.launch({
    headless: false
});
const page = await browser.newPage();
async function fillForm() {
    await page.goto("https://demoqa.com/automation-practice-form");
    await page.fill("#firstName", "Jaykit");
    await page.fill("#lastName", "Maurya");
    await page.fill("#userEmail", "jaykitmaurya19@gmail.com");
    await page.locator("label[for='gender-radio-1']").click();
    await page.fill("#userNumber", "9653207317");
    await page.click("#dateOfBirthInput");
    await page.keyboard.press("Control+A");
    await page.keyboard.type("19 Jul 2002");
    await page.keyboard.press("Enter");
    const subject = ["eng", "hindi", "math", "physic", "chemistry"];
    for (const i of subject) {
        await page.fill("#subjectsInput", i);
        await page.waitForTimeout(500);
        await page.keyboard.press("Enter");
    }
    await page.check("#hobbies-checkbox-1");
    await page.check("#hobbies-checkbox-2");
    await page.setInputFiles("#uploadPicture", "./challenge.xlsx");
    await page.fill("#currentAddress", "Bhayandar West");
    await page.click("#react-select-3-input");
    await page.keyboard.type("uttar");
    await page.keyboard.press("Enter");
    await page.waitForTimeout(500);
    await page.click("#react-select-4-input");
    await page.keyboard.type("lucknow");
    await page.keyboard.press("Enter");
    await page.click("#submit");
    await page.waitForTimeout(2000);

    // Verify submission
    await page.click("#closeLargeModal");

    await page.waitForTimeout(3000);

    await browser.close();
}

fillForm();