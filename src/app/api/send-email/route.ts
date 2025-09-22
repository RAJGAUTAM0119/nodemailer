// import { NextResponse } from "next/server";
// import nodemailer from "nodemailer";

// export async function POST() {
//   const transporter = nodemailer.createTransport({
//     host: "smtp.gmail.com",
//     port: 587,
//     secure: false,
//     auth: {
//       user: process.env.EMAIL_USER,
//       pass: process.env.EMAIL_APP_PASSWORD,
//     },
//   });

//   try {
//     const info = await transporter.sendMail({
//       from: process.env.EMAIL_USER,
//       to: process.env.EMAIL_RECIEVER,
//       subject: "Hello ✔",
//       text: "This is my first email by node mailer",
//     //   html: "<b>Hello world?</b>",
//     });

//     return NextResponse.json({ success: true, messageId: info.messageId });
//   } catch (error) {
//     return NextResponse.json(
//       { success: false, error: error.message },
//       { status: 500 }
//     );
//   }
// }
