

const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const userModel = require('../models/UserSchema');

// ================= REGISTER =================

const Register = async (req, res) => {
    try {
        const userCred = req.body;

        // Check required fields
        if (
            !userCred.name ||
            !userCred.Age ||
            !userCred.email ||
            !userCred.password ||
            !userCred.height ||
            !userCred.weight
        ) {
            return res.status(400).send({
                message: "All fields are required"
            });
        }

        // Hash password
        const hpass = await bcrypt.hash(userCred.password, 10);

        // Create new user
        const data = await userModel.create({
            name: userCred.name.trim(),
            Age: Number(userCred.Age),
            email: userCred.email.trim().toLowerCase(),
            password: hpass,
            height: Number(userCred.height),
            weight: Number(userCred.weight),
            role: "user"
        });

        res.status(201).send({
            message: "Registered successfully"
        });

    } catch (err) {
        console.log("REGISTRATION ERROR:", err);

        if (err.code === 11000) {
            return res.status(409).send({
                message: "Email already exists. Please use another email."
            });
        }

        if (err.name === "ValidationError") {
            return res.status(400).send({
                message: err.message
            });
        }

        res.status(500).send({
            message: err.message || "Registration failed"
        });
    }
};


// ================= LOGIN =================

const Login = async (req, res) => {
    try {
        const UserCred = req.body;

        if (!UserCred.email || !UserCred.password) {
            return res.status(400).send({
                message: "Email and password are required"
            });
        }

        // Find user
        const data = await userModel.findOne({
            email: UserCred.email.trim().toLowerCase()
        });

        if (!data) {
            return res.status(404).send({
                message: "User not found"
            });
        }

        // Compare password
        const success = await bcrypt.compare(
            UserCred.password,
            data.password
        );

        if (!success) {
            return res.status(401).send({
                message: "Incorrect password"
            });
        }

        // Check JWT secret
        if (!process.env.JWT_SECRET) {
            throw new Error("JWT_SECRET is not configured");
        }

        // Generate token
        const token = jwt.sign(
            {
                id: data._id,
                email: data.email,
                role: data.role
            },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );

        res.status(200).send({
            message: "User Login Successfully",
            Token: token
        });

    } catch (err) {
        console.log("LOGIN ERROR:", err);

        res.status(500).send({
            message: "Login failed"
        });
    }
};


// ================= EXPORT =================

module.exports = {
    Login,
    Register
};
