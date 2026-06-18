//index3.js
import Exceljs from "exceljs";


async function ExcelCreation() {
    const workbook = new Exceljs.Workbook("Student");
    const worksheet = workbook.addWorksheet("sheet1");

    await worksheet.addRow(["name", "phone", "age", "mail"]);
    await worksheet.addRow(["jaykit", 9653207317, 24, "jaykitmaurya19@gmail.com"]);
    await worksheet.addRow(["amit", 9234582935, 23, "amit@gmail.com"]);
    await worksheet.addRow(["ram", 9828491939, 20, "ramchavan@gmail.com"]);
    await worksheet.addRow(["manish", 2348592830, 23, "manish@gmail.com"]);
    await worksheet.addRow(["yogesh", 2829495189, 27, "yogeshmewara@gmail.com"]);

    await workbook.xlsx.writeFile("students.xlsx");
    console.log("file is created");
}

//ExcelCreation();

async function readExcel() {
    const workbook = new Exceljs.Workbook();
    await workbook.xlsx.readFile("./students.xlsx");
    const worksheet = workbook.getWorksheet("sheet1");


    worksheet.eachRow((row, index) => {
        if (index == 1) {
            return;
        };
        if (row.hasValues) {
            console.log(row.getCell(1).value);
            console.log(row.getCell(2).value);
            console.log(row.getCell(3).value);
            console.log(row.getCell(4).value);
            console.log("--------------");
        }

    })
}
readExcel();

async function checkworksheet() {
    const workbook = new Exceljs.Workbook();
    await workbook.xlsx.readFile("./students.xlsx");
    workbook.worksheets.forEach((sheet) => {
        console.log(sheet.name);
    })
}

// checkworksheet();
