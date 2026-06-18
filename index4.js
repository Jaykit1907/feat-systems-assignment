import express from "express";
import nodemailer from "nodemailer";
import { ExcelData } from "./index.js";
import dotenv from "dotenv";

const app = express();
dotenv.config();
const transport = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.Email,
        pass: process.env.pass
    }
});
app.get("/", (req, res) => {

    res.send("this is home page");
}
);
app.get("/sendmail", async (req, res) => {
    try {
        await ExcelData();
        await sendMail();
        console.log('send succesfully..');
    }
    catch (err) {
        console.log("error occured", err);
    }
    res.send("mail send page");

})


async function sendMail() {
    const attachments = [];
    for (let i = 2; i <= 11; i++) {
        attachments.push({
            filename: `data${i}.png`,
            path: `./data${i}.png`
        })
    }
    const info = await transport.sendMail({
        from: process.env.Email,
        to: process.env.receiver_mail,
        subject: "nodjs testing",
        text: "this is testing mail",
        attachments

    })
    return info;
}
app.listen(5000, () => {
    console.log("server running on 5000");
})