const mongoose=require('mongoose');
let UserSchema=mongoose.Schema({
    name:{
        type:String,
        required:[true,"Name is required"]
    },
    Age:{
        type:Number,
        required:[true,"Age is required"],
        min:[16,"Age should be greater than 16"],
        max:[100,"Age should be less than 100"]
    },
    email:{
        type:String,
        required:[true,"Email is required"],
        unique:[true,"Email already exists"]
    },
    password:{
        type:String,
        required:[true,"Password is required"],
        minLength:[8,"Password should be greater than 8 characters"]
    },
    height:{
        type:Number,
        required:[true,"Height is required"],   
    },
    weight:{
        type:Number,
        required:[true,"Weight is required"],
    },
    role:{
        type:String,
        required:[true,"Role is required"],
        enum:["user","admin"]
    }
},{timestamps:true});


let UserModel=mongoose.model("User",UserSchema);


module.exports=UserModel;