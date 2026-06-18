const mongoose = require("mongoose");

const connectDb = async () => {
    try {
        await mongoose.connect(
            "mongodb+srv://lakshmimanikantakodavati_db_user:kodavati@cluster0.yowrkpn.mongodb.net/?appName=Cluster0"
        );

        console.log("MongoDB Connected");
    } catch (err) {
        console.log(err);
    }
};

module.exports = connectDb;