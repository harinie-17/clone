
const express = require('express');
const router = express.Router();

const {
    myTracks,
    myTrackDate,
    addFoodTrack
} = require('../controllers/TrackControllers');

const {
    middleware
} = require('../controllers/middlewares/authMiddleware');

router.post('/addfoodtrack', middleware, addFoodTrack);

router.get('/mytracks', middleware, myTracks);

router.get('/mytrackdate/:date', middleware, myTrackDate);

module.exports = router;
