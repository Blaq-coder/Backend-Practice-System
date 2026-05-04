const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const UserModel = require('../models/users');
require('dotenv').config();

// Register a new user
exports.register = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        // Check if the user already exists
        const existingUser = await UserModel.findOne({
            email: email.lowercase()
        });
        if (existingUser) {
            return res.status(400).json({
                message: 'User already exists'
            });
        }
        // Hash the password
        const hashedPassword = await bcrypt.hash(password, 10);
        // Create a new user

        const newUser = new UserModel({
            name,
            email: email.lowercase(),
            password: hashedPassword
        });
        await newUser.save();
        res.status(201).json({
            message: 'User registered successfully'
        });
    }
    catch (error) {
        res.status(500).json({
            message: 'Server error',
            error: error.message
        });
    }
};

