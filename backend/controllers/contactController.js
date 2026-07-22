import { catchAsyncErrors } from "../middlewares/catchAsyncErrors.js";
import ErrorHandler from "../middlewares/error.js";
import { sendEmail } from "../utils/sendEmail.js";

export const contact = catchAsyncErrors(async (req, res, next) => {
  const { name, email, phone, subject, message } = req.body;

  if (!name || !email || !phone || !subject || !message) {
    return next(new ErrorHandler("Please fill full form.", 400));
  }

  try {
    await sendEmail({
      email: "formywork293@gmail.com",
      subject: `Contact Form Submission: ${subject}`,
      message: `
        Name: ${name}
        Email: ${email}
        Phone: ${phone}
        Subject: ${subject}
        Message: ${message}
      `,
    });
    res.status(200).json({
      success: true,
      message: "Message sent successfully.",
    });
  } catch (error) {
    return next(new ErrorHandler("Failed to send message.", 500));
  }
});
