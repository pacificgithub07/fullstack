import asyncHandler from 'express-async-handler';
import bcrypt from 'bcryptjs';
import User from "../models/user.model.js";
import { generateToken } from './token.js'; 

const loginUser = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    // Find user by email
    const user = await User.findOne({ email });

    if (!user) {
        res.status(400);
        throw new Error('User not registered');
    }

    // Check password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
        res.status(400);
        throw new Error('Password is not valid');
    }

    // Success
    res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        token: generateToken(user._id),
    });
});

export default loginUser;
