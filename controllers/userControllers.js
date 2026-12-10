
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const userModel = require('../models/UserSchema');

// REGISTER


const Register = async (req, res) => {
    try {
        const userCred = req.body;

        // Only normal user registration is allowed publicly
        const hpass = await bcrypt.hash(userCred.password, 10);

        const data = await userModel.create({
            name: userCred.name,
            Age: userCred.Age,
            email: userCred.email,
            password: hpass,
            height: userCred.height,
            weight: userCred.weight,
            role: "user"
        });

        res.status(201).send({
            message: "Registered successfully"
        });

    } catch (err) {
        console.log(err);
        res.status(500).send({
            message: "Registration failed"
        });
    }
};


// LOGIN
const Login = async (req, res) => {
    try {
        let UserCred = req.body;

        let data = await userModel.findOne({
            email: UserCred.email
        });

        if (!data) {
            return res.status(404).send({
                message: "User not found"
            });
        }

        let success = await bcrypt.compare(
            UserCred.password,
            data.password
        );

        if (!success) {
            return res.status(401).send({
                message: "Incorrect Password"
            });
        }

        let token = jwt.sign(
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

    }
    catch (err) {
        console.log(err);

        res.status(500).send({
            message: "Login Failed"
        });
    }
};

// EXPORT
module.exports = { Login, Register };
