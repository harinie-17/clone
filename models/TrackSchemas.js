
const mongoose = require('mongoose');
const trackSchema = mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        required: [true, "User Id is Mandatory"]
    },
    foodId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "foods",
        required: [true, "FoodId is Mandatory"]
    },
    date: {
    type: String,
    default: () => new Date().toISOString().split('T')[0]
},
    quantity:{
        type: Number,
        required: [true, "Quantity is Mandatory"]
    },
},{timestamps: true});


let trackModel = mongoose.model("track", trackSchema);

module.exports = trackModel;