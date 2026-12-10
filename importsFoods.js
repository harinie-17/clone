
require('dotenv').config();

const mongoose = require('mongoose');
const connectDb = require('./config/db');
const foodModel = require('./models/FoodSchema');
const foods = require('./nutrify_30_food_items.json');

const importFoods = async () => {
    try {
        await connectDb();

        // Read all existing food names
        const existingFoods = await foodModel.find({}, { name: 1 });

        const existingNames = new Set(
            existingFoods.map(food => food.name.trim().toLowerCase())
        );

        let added = 0;
        let skipped = 0;

        for (const food of foods) {
            const foodName = food.name.trim().toLowerCase();

            if (existingNames.has(foodName)) {
                console.log(`Skipped: ${food.name}`);
                skipped++;
                continue;
            }

            await foodModel.create(food);

            existingNames.add(foodName);
            console.log(`Added: ${food.name}`);
            added++;
        }

        console.log('\nImport completed!');
        console.log('Foods added:', added);
        console.log('Duplicates skipped:', skipped);

    } catch (error) {
        console.log('Import error:', error.message);
    } finally {
        await mongoose.disconnect();
    }
};

importFoods();
