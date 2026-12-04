
import dotenv from "dotenv";
dotenv.config();

const { sendEmail } = await import("./src/utils/sendEmail.js");

try {
  await sendEmail({
    to: "23l31a05a5@gmail.com",
    subject: "BloodLink Email Test",
    text: "Hello! This is a test email from BloodLink. Email sending is working.",
    html: "<h2>BloodLink Email Test</h2><p>Email sending is working successfully!</p>",
  });

  console.log("Test completed successfully!");
} catch (error) {
  console.error("Test failed:", error.message);
}
