const { addCollege, getAllColleges, getCollegeById, updateCollege, deleteCollege } = require("../controller/collegeController");
const express = require("express");
const router = express.Router();
const multer = require("multer");

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/");
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + "-" + file.originalname);
    }
});

const upload = multer({
    storage
});

// Configure upload.array("images", 5) to handle up to 5 image uploads
router.post("/add", upload.array("images", 5), addCollege);
router.get("/", getAllColleges);
router.get("/:id", getCollegeById);
router.put("/update/:id", upload.array("images", 5), updateCollege);
router.delete("/delete/:id", deleteCollege);

module.exports = router;
