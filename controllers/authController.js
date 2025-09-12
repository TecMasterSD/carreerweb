const User = require('../models/users')
const bcrypt = require('bcryptjs')
const crypto = require('crypto')
const jwt = require('jsonwebtoken')
const transporter = require("../config/nodemailer");

exports.Register = async (req , res) => 
{
    const {name , email , password} = req.body
    if(await User.findOne({email}))
        return res.status(400).json({masg: "E-mail Exist!"})
    const hashed = await bcrypt.hash(password, 9)
    const user = await User.create({name , email , password : hashed})
    const token = jwt.sign({id: user._id}, process.env.JWT_SECRET, {expiresIn: '15m'})
    res.json({user, token})
}


exports.Login = async (req, res) => {
  try {
    const { email, password } = req.body

    const user = await User.findOne({ email })

    if (!user) return res.status(400).json({ msg: "User not found" })

    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch) return res.status(400).json({ msg: "Invalid credentials" })

    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "15m" }
    )

    res.json({
      msg: "Login successful",
      token,
      user: { id: user._id, name: user.name, email: user.email }
    })
  } catch (err) {
    console.error(err)
    res.status(500).json({ msg: "Server error" })
  }
}

exports.ForgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    // generate random token
    const token = crypto.randomBytes(20).toString("hex");

    // update user with reset token
    const user = await User.findOneAndUpdate(
      { email },
      { passwordToken: token },
      { new: true }
    );

    if (!user) return res.status(400).json({ msg: "User not found" });

    // password reset URL (frontend route)
    const resetUrl = `http://localhost:3000/reset-password/${token}`;

    // send email
    try {
    await transporter.sendMail({
      from: `"Career Passport" <${process.env.SMTP_USER}>`,
      to: email,
      subject: "Password Reset Request",
      html: `
        <h3>Hello ${user.name || ""},</h3>
        <p>You requested to reset your password.</p>
        <p>Click below link to reset it:</p>
        <a href="${resetUrl}" target="_blank">${resetUrl}</a>
        <p>If you didn’t request this, please ignore.</p>
      `
    });
    } catch (emailErr) {
      console.error("Error sending email:", emailErr);
      return res.status(500).json({ msg: "Error sending email" });
    }

    res.json({
      msg: "Password reset email sent successfully",
      token // ⚠️ only include token in response for debugging — remove in production
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: err.message });
  }
};

exports.ResetPassword = async (req, res) => {
  try {
    const { token, newPassword } = req.body;

    if (!token) {
      return res.status(400).json({ msg: "Token is required" });
    }

    if (!newPassword) {
      return res.status(400).json({ msg: "New password is required" });
    }

    const user = await User.findOne({ passwordToken: token });
    if (!user) return res.status(400).json({ msg: "Invalid or expired token" });

    const hashed = await bcrypt.hash(newPassword, 9);

    await User.findOneAndUpdate(
      { _id: user._id },
      { password: hashed, passwordToken: null },
      { new: true }
    );

    res.json({ msg: "Password has been reset successfully, email sent" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: err.message });
  }
};

