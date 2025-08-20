const nodemailer = require("nodemailer");

const createTransporter = () =>
  nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

const sendNotificationEmail = async (allowanceRequest) => {
  const transporter = createTransporter();
  const { user, amount, description, date } = allowanceRequest;

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: process.env.HR_EMAIL,
    subject: `New Allowance Request from ${user.name}`,
    html: `<h3>${user.name} requested ₹${amount}</h3><p>${description}</p><p>Date: ${new Date(date).toLocaleDateString()}</p>`,
  };

  return transporter.sendMail(mailOptions);
};

module.exports = { sendNotificationEmail };
