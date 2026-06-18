const mongoose = require("mongoose");

const CollegeSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    fee: {
        type: Number,
        required: true
    },
    description: {
        type: String
    },
    images: {
        type: [String],
        default: []
    }
}, {
    timestamps: true
});

module.exports = mongoose.model("College", CollegeSchema);
