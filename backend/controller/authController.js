import jwt from "jsonwebtoken";
import { User } from "../models/User.js";

const generateToken = (id) => {
    return jwt.sign({id}, process.env.JWT_SECRET, {
        expiresIn: "7d",
    });
};

export const registerUser = async (req, res) => {
    const { name, email, password } = req.body;

    try {
        if (!name || !email || !password) {
            return res.status(400).json({message: "Please fill all fields"});
        }

        //check if user exists
        const userExist = await User.findOne({ email });
        if (userExist) {
            return res.status(400).json({message: "User already exists"});
        }

        //create user
        const user = await User.create({ name, email, password});
        if (user) {
            res.status(201).json({message: "User register successfully", token: generateToken(user._id)});
        } else {
            return res.status(400).json({message: "Invalid user data"});
        }
    } catch (error) {
        res.status(500).json({message: "Server error"});
    }
};

export const loginUser = async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email }).select("+password");

        if (user && (await user.matchPassword(password))){
            res.json({
                message: "Login successful",
                _id: user._id,
                name: user.name,
                email: user.email,
                toekn: generateToken(user._id)
            });
        } else {
            return res.status(400).json({message: "Invalid Credentials"});
        }
    } catch (error) {
        res.status(500).json({message: "Server error"});
    }
};

export const getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            avatar: user.avatar,
            isPro: user.isPro,
        });
    } catch (error) {
        res.status(500).json({message: "Server error"});
    }
};

export const updateUserProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);

        if (user) {
            user.name = req.body.name || user.name;
            const updatedUser = await user.save();

            res.json({
                _id: updatedUser._id,
                name: updatedUser.name
            });
        } else {
            return res.status(400).json({message: "User not found"})
        }
    } catch (error) {
        res.status(500).json({message: "Server error"});
    }
};