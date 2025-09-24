const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("../models/user.model.js");

async function registerUser(req, res) {
  try {
    const { fullName, email, password, mobile, role } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "This user already exists with this email" });
    }

    // Password validation
    if (password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters long" });
    }

    // Mobile validation
    if (mobile.length < 11) {
      return res.status(400).json({ message: "Mobile number must be at least 11 digits" });
    }

    // Hash password
    const hashPassword = await bcrypt.hash(password, 10);

    // Create new user
    const createUser = await User.create({
      fullName,
      password: hashPassword,
      email,
      mobile,
      role,
    });

    return res.status(201).json({ message: "User created successfully", user: createUser });

  } catch (error) {
    console.error("Error in registerUser:", error);
    res.status(500).json({ error: error.message });
  }
}
module.exports=registerUser;