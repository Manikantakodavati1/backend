const express = require('express');
const app = express();
const path = require('path');
const connectdb = require('./config/db');
const collegeRoute = require("./router/collegeRoute");
const authroute = require('./router/authRoute');

// Middleware
app.use(express.json());

// Serve uploads folder as static files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Database Connection
connectdb();

// API Routes
app.use("/api/v1/colleges", collegeRoute);
app.use("/api/auth", authroute);

app.get("/", (req, res) => {
    res.send("Server is working");
});

app.listen(3000, () => {
    console.log("Server started on port 3000");
});