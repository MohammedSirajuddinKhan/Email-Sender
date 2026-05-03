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

function sendMail(to, sub, msg) {
  transporter.sendMail({
    to: to,
    subject: sub,
    html: msg,
  });
  console.log("Email sent successfully");
  
}

sendMail(
  "sirajuddinkhan7718@gmail.com",
  "This is subject",
  "This is test message",
);
