
import nodemailer from "nodemailer";

const transport = nodemailer.createTransport({
  service: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_APP_PASSWORD,
  },
});

async function sendEmail() {
  const info = await transport.sendMail({
    from: process.env.EMAIL_USER,
    to: process.env.EMAIL_RECIEVER,
    subject: "Hello This is RAJ",
    text: "hello this is my nodemailer email",
  });
  console.log("Message sent:", info.messageId);
}
sendEmail();

const Page = () => {
  return (
    <div>
      <div className="w-[100vw] flex items-center justify-center h-[100vh]">
        <button
          type="submit"
          onClick={sendEmail}
          className="flex border  transition-all hover:text-black font-semibold leading-10 hover:border-black/5 py-2 px-10 rounded-full cursor-pointer hover:bg-green-400"
        >
          Send Email
        </button>
      </div>
    </div>
  );
};
export default Page;

// "use client";

// async function sendEmail() {
//   try {
//     const response = await fetch("/api/send-email", {
//       method: "POST",
//     });
//     const data = await response.json();

//     if (data.success) {
//       alert("Email sent successfully!");
//       console.log("Message sent:", data.messageId);
//     } else {
//       alert("Failed to send email: " + data.error);
//     }
//   } catch (error) {
//     console.error("Error sending email:", error);
//     alert("Error sending email. Please try again.");
//   }
// }

// export default function Home() {
//   return (
//     <div>
//       <div className="w-[100vw] flex items-center justify-center h-[100vh]">
//         <button
//           type="submit"
//           onSubmit={sendEmail}
//           className="flex border  transition-all hover:text-black font-semibold leading-10 hover:border-black/5 py-2 px-10 rounded-full cursor-pointer hover:bg-green-400"
//         >
//           Send Email
//         </button>
//       </div>
//     </div>
//   );
// }
