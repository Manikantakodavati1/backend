const College = require("../models/College");

// Add a new college
exports.addCollege = async (req, res) => {
    try {
        const { name, fee, description } = req.body;
        
        // Map uploaded files to their paths
        const images = req.files ? req.files.map(file => file.path) : [];

        const college = await College.create({
            name,
            fee,
            description,
            images
        });

        res.status(201).json({
            message: "College added successfully",
            college
        });
    } catch (err) {
        res.status(500).json({
            message: err.message || err
        });
    }
};

// Get all colleges
exports.getAllColleges = async (req, res) => {
    try {
        const colleges = await College.find();
        res.status(200).json({
            message: "Colleges retrieved successfully",
            colleges
        });
    } catch (err) {
        res.status(500).json({
            message: err.message || err
        });
    }
};

// Get a college by ID
exports.getCollegeById = async (req, res) => {
    try {
        const college = await College.findById(req.params.id);
        if (!college) {
            return res.status(404).json({
                message: "College not found"
            });
        }
        res.status(200).json({
            message: "College retrieved successfully",
            college
        });
    } catch (err) {
        res.status(500).json({
            message: err.message || err
        });
    }
};

// Update a college
exports.updateCollege = async (req, res) => {
    try {
        const updateData = { ...req.body };
        
        // If files were uploaded, update the images array
        if (req.files && req.files.length > 0) {
            updateData.images = req.files.map(file => file.path);
        }

        const college = await College.findByIdAndUpdate(
            req.params.id,
            updateData,
            {
                returnDocument: 'after',
                runValidators: true
            }
        );

        if (!college) {
            return res.status(404).json({
                message: "College not found"
            });
        }

        res.status(200).json({
            message: "College updated successfully",
            college
        });
    } catch (err) {
        res.status(500).json({
            message: err.message || err
        });
    }
};

// Delete a college
exports.deleteCollege = async (req, res) => {
    try {
        const college = await College.findByIdAndDelete(req.params.id);
        if (!college) {
            return res.status(404).json({
                message: "College not found"
            });
        }
        res.status(200).json({
            message: "College deleted successfully"
        });
    } catch (err) {
        res.status(500).json({
            message: err.message || err
        });
    }
};
