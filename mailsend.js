const { log } = require("console");
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  secure: true,
  host: "smtp.gmail.com",
  port: 465,
  auth: {
    user: "sirajuddinkhan7718@gmail.com",
    pass: "hpidafoqejstyxpw",
  },
});

async function sendMail(to, sub, msg) {
  await transporter.sendMail({
    to: to,
    subject: sub,
    html: msg,
  });
  console.log("Email sent successfully");
  
}

sendMail(
  "farhinkhan151@gmail.com",
  "This is subject",
  "This is test message",
);
