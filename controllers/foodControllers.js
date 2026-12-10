
const foodModel = require('../models/FoodSchema');

// Search food by name
const foods = async (req, res) => {
    try {
        const UserFood = req.params.name;

        const data = await foodModel.find({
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
};

// Add new food
const AddNewFood = async (req, res) => {
    try {
        const data = await foodModel.create(req.body);

        res.status(201).send({
            message: "Food added successfully",
            data
        });
    }
    catch (err) {
        console.log(err);
        res.status(500).send({
            message: "Server failed to add food"
        });
    }
};

// Edit food
const EditFood = async (req, res) => {
    try {
        const data = await foodModel.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!data) {
            return res.status(404).send({
                message: "Food not found"
            });
        }

        res.status(200).send({
            message: "Food updated successfully",
            data
        });
    }
    catch (err) {
        console.log(err);
        res.status(500).send({
            message: "Failed to update food"
        });
    }
};

// Delete food
const DeleteFood = async (req, res) => {
    try {
        const data = await foodModel.findByIdAndDelete(req.params.id);

        if (!data) {
            return res.status(404).send({
                message: "Food not found"
            });
        }

        res.status(200).send({
            message: "Food deleted successfully"
        });
    }
    catch (err) {
        console.log(err);
        res.status(500).send({
            message: "Failed to delete food"
        });
    }
};

module.exports = {
    foods,
    AddNewFood,
    EditFood,
    DeleteFood
};
