/*const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const UserModel = require('./Schemas/UserSchema');
const foodModel = require('./Schemas/FoodSchema');
const trackModel = require('./Schemas/TrackSchemas');
require('dotenv').config({ path: './Schemas/.env' });
//Creating a server 
const app = express();
app.use(express.json());


app.get('/register', async (req, res) => {
    try {
        let data = await UserModel.find();
        res.send(data);
    } catch (err) {
        console.log(err);
    }
});

app.get('/foods', async (req, res) => {
    try {
        let data = await foodModel.find();
        res.send(data);
    }
    catch (err) {
        console.log(err);
    }                               
    
})
//Register Endpoint
app.post('/register',  async (req, res) => {
    let UserCred = req.body;
    try{
        bcrypt.hash(UserCred.password, 10, async (err, hpass) => {
            if(hpass){
                UserCred.password = hpass;
                let User = await UserModel.create(UserCred)
                res.status(201).send({"message":"Your Info Registered Successfully"})
            }

        })
        // let data = await UserModel.create(UserCred)
        // res.send({"message": "User Registered Successfully"})
    }
    catch(err){
        console.log(err);
    }

});

// //Login Endpoint
app.post("/Login",async(req,res)=>{
    let UserCred = req.body;
    try{
        let data =await UserModel.findOne({email:UserCred.email})
        if(!data){
            res.send({"message":"User not found"})
        }
        else{
            bcrypt.compare(UserCred.password,data.password,(err,success)=>{
                if(success){
                    jwt.sign(UserCred.email,"Target@001",(err,token)=>{
                        if(token){
                            res.send({"message":"User Login","Token":token})
                        }
                        else{
                            res.send({"message":"Token not generated"})
                        }
                    })
                }
                else{
                    res.send({"message":"Incorrect Password"})
                }
            })
        }
    }
    catch(err){     
        console.log(err)}
});


//Searching a specific food item
app.get("/foods/:name",async(req,res)=>{
    let UserFood = req.params.name
    try{
        let data = await foodModel.find({name:{$regex:UserFood,$options:"i"}})
        if(!data){
            res.send({"message":"Food not found"})  
        }
        else{
        res.status(200).send(data)
        }

    }
    catch(err){
        res.status(500).send({"message":"Server Error"})
        console.log(err)
    }   
})


app.post("/addFoodTrack", async(req,res)=>{
    let userData = req.body;
    try{
        let data = await trackModel.create(userData)
        res.status(201).send({"message":"Food Track Added Successfully"})
    }
    catch(err){
        console.log(err)
    }   
});

app.get("/mytrack/:id", async(req,res)=>{
    let userId = req.params.id;

    try{
        let data = await trackModel.find({userId: userId});
        res.status(200).send(data);
    }
    catch(err){
        res.status(500).send({"message":"Server Failed to Load"});
        console.log(err);
    }
});


//Getting track data on a specific date
app.get("/mytrack/:id/:date", async(req,res)=>{
    let id = req.params.id;
    let userdate = new Date(req.params.date);
    let stringDate = userdate.getDate()+"/"+(userdate.getMonth()+1)+"/"+userdate.getFullYear();
    res.send(stringDate);
    try{
        let data = await trackModel.find({userId: id, date: date}).populate("userId").populate("foodId");
        res.send(data);
    }
    catch(err){
        res.status(500).send({"message":"Server Failed to Load"});
        console.log(err);
    }

});*/






const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const UserModel = require('./models/UserSchema');
const foodModel = require('./models/FoodSchema');
const trackModel = require('./models/TrackSchemas');

require('dotenv').config();
const helmet = require('helmet');
const { rateLimit } = require('express-rate-limit');

// Creating a server
const app = express();

app.use(express.json());
app.use(helmet());


// Rate Limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    message: "Too many requests from this IP, please try again after 15 minutes"
});

app.use("/login", limiter);
app.use("/register", limiter);


// JWT Middleware
function Middleware(req, res, next) {
    let auth = req.headers.authorization;
    if (!auth) {
        return res.status(401).send({
            "message": "Unauthorized User"
        });
    }
    else {
        let token = auth.split(" ")[1];
        console.log(auth);
        console.log(token);
        next();
    }
}


// GET All Users
app.get('/register', async (req, res) => {

    try {
        let data = await UserModel.find();
        res.status(200).send(data);
    }
    catch (err) {
        console.log(err);
        res.status(500).send({ message: "Server Error" });
    }

});


// GET All Foods
app.get('/foods', Middleware, async (req, res) => {

    try {
        let data = await foodModel.find();
        res.status(200).send(data);
    }
    catch (err) {
        console.log(err);
        res.status(500).send({ message: "Server Error" });
    }

});


// REGISTER API
app.post('/register', async (req, res) => {

    let UserCred = req.body;

    try {

        let hpass = await bcrypt.hash(UserCred.password, 10);

        UserCred.password = hpass;

        let User = await UserModel.create(UserCred);

        res.status(201).send({
            message: "Your Info Registered Successfully"
        });

    }
    catch (err) {
        console.log(err);

        res.status(500).send({
            message: "Registration Failed"
        });
    }

});


// LOGIN API
app.post("/login", async (req, res) => {

    let UserCred = req.body;

    try {

        let data = await UserModel.findOne({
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
            { id: data._id, email: data.email, role: data.role },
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

});


// SEARCHING A SPECIFIC FOOD ITEM
app.get("/foods/:name", Middleware, async (req, res) => {

    let UserFood = req.params.name;

    try {

        let data = await foodModel.find({
            name: { $regex: UserFood, $options: "i" }
        });

        if (data.length === 0) {
            return res.status(404).send({
                message: "Food not found"
            });
        }

        res.status(200).send(data);

    }
    catch (err) {
        console.log(err);

        res.status(500).send({
            message: "Server Error"
        });
    }

});


// ADD FOOD TRACK
app.post("/addFoodTrack", Middleware, async (req, res) => {

    let userData = req.body;

    try {

        let data = await trackModel.create(userData);

        res.status(201).send({
            message: "Food Track Added Successfully"
        });

    }
    catch (err) {
        console.log(err);

        res.status(500).send({
            message: "Unable to Add Food Track"
        });
    }

});


// GET TRACKING RECORDS USING USER ID
app.get("/mytrack/:id", Middleware, async (req, res) => {

    let userId = req.params.id;

    try {

        let data = await trackModel.find({
            userId: userId
        })
        .populate('userId')
        .populate('foodId');

        res.status(200).send(data);

    }
    catch (err) {
        console.log(err);

        res.status(500).send({
            message: "Server Failed to Load"
        });
    }

});


// GET TRACKING RECORDS USING DATE
app.get("/mytrack/date/:date", Middleware, async (req, res) => {

    let date = req.params.date;

    try {

        let data = await trackModel.find({
            date: date
        })
        .populate('userId')
        .populate('foodId');

        res.status(200).send(data);

    }
    catch (err) {
        console.log(err);

        res.status(500).send({
            message: "Server Failed to Load"
        });
    }

});


// GET TRACKING RECORDS USING USER ID AND DATE
app.get("/mytrack/:id/:date", Middleware, async (req, res) => {

    let id = req.params.id;

    let userdate = new Date(req.params.date);

    if (isNaN(userdate.getTime())) {
        return res.status(400).send({
            message: "Invalid Date"
        });
    }

    let startDate = new Date(userdate);
    startDate.setUTCHours(0, 0, 0, 0);

    let endDate = new Date(userdate);
    endDate.setUTCHours(23, 59, 59, 999);

    try {

        let data = await trackModel.find({
            userId: id,
            date: {
                $gte: startDate,
                $lte: endDate
            }
        })
        .populate('userId')
        .populate('foodId');

        res.status(200).send(data);

    }
    catch (err) {
        console.log(err);

        res.status(500).send({
            message: "Server Failed to Load"
        });
    }

});


app.get("/users",Middleware, async(req,res)=>{
    try{
        let data =await userModel.find();
        res.status(200).send(data);
    }
    catch(err){ 
    res.status(500).send({message:"Server Error"})
    console.log(err)
}
})



// CONNECTING TO DATABASE
mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("Connected to Database");
})
.catch((err) => {
    console.log(err);
});


// ASSIGNING PORT NUMBER
app.listen(process.env.PORT, () => {
    console.log("Server is running on " + process.env.PORT);
});