//index.js
import ExcelJS from "exceljs";
import { chromium } from "playwright";

const browser = await chromium.launch({
    headless: false
});


export async function ExcelData() {
    const page = await browser.newPage();

    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile("./challenge.xlsx");
    const worksheet = workbook.getWorksheet("Sheet1");
    await page.goto("https://rpachallenge.com/");
    await page.getByRole("button", { name: "Start" }).click();

    for (let i = 2; i <= worksheet.rowCount; i++) {

        const row = worksheet.getRow(i);

        if (row.hasValues) {
            await page.fill('[ng-reflect-name="labelFirstName"]', row.getCell(1).value);
            await page.fill('[ng-reflect-name="labelLastName"]', row.getCell(2).value);
            await page.fill('[ng-reflect-name="labelCompanyName"]', row.getCell(3).value);
            await page.fill('[ng-reflect-name="labelRole"]', row.getCell(4).value);
            await page.fill('[ng-reflect-name="labelAddress"]', row.getCell(5).value);
            await page.fill('[ng-reflect-name="labelEmail"]', row.getCell(6).value);
            await page.fill('[ng-reflect-name="labelPhone"]', String(row.getCell(7).value));
            await page.waitForTimeout(2000);
            await page.screenshot({
                path: `./data${i}.png`,
                fullPage: true
            })
            await page.locator('input[value="Submit"]').click();
            await page.waitForTimeout(2000);
            console.log(i - 1);
        }
    }
    await browser.close();

}

async function getSheetdata() {
    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile("./challenge.xlsx");
    workbook.worksheets.forEach((sheet) => {
        console.log(sheet.name);
    })

}

//ExcelData();

