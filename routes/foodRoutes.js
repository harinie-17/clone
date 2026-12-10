
const express = require('express');
const router = express.Router();

const {
    foods,
    AddNewFood,
    EditFood,
    DeleteFood
} = require('../controllers/foodControllers');

const {
    middleware,
    adminMiddleware
} = require('../controllers/middlewares/authMiddleware');

// Search food
router.get('/foods/:name', middleware, foods);

// Admin: Add food
router.post('/addfood', middleware, adminMiddleware, AddNewFood);

// Admin: Edit food
router.put('/editfood/:id', middleware, adminMiddleware, EditFood);

// Admin: Delete food
router.delete('/deletefood/:id', middleware, adminMiddleware, DeleteFood);

module.exports = router;
