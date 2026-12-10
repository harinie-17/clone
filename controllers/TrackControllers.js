
const trackModel = require('../models/TrackSchemas');

const myTracks = async (req, res) => {
    try {
        const data = await trackModel.find({
            userId: req.user.id
        })
        .populate('foodId');

        res.status(200).send(data);
    }
    catch (err) {
        console.log(err);
        res.status(500).send({
            message: "Server Failed to Load"
        });
    }
};

const myTrackDate = async (req, res) => {
    const date = req.params.date;

    try {
        const data = await trackModel.find({
            userId: req.user.id,
            date: date
        })
        .populate('foodId');

        res.status(200).send(data);
    }
    catch (err) {
        console.log(err);
        res.status(500).send({
            message: "Server Failed to Load"
        });
    }
};

const addFoodTrack = async (req, res) => {
    try {
        const data = await trackModel.create({
            ...req.body,
            userId: req.user.id
        });

        res.status(201).send({
            message: "Food Track Added Successfully",
            data
        });
    }
    catch (err) {
        console.log(err);
        res.status(500).send({
            message: "Unable to Add Food Track"
        });
    }
};

module.exports = {
    myTracks,
    myTrackDate,
    addFoodTrack
};
