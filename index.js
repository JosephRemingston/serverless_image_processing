var express = require('express');
var bodyParser = require('body-parser');
var AWS = require('aws-sdk');
var jwt = require('jsonwebtoken');
const crypto = require('crypto');
const cors = require('cors');
const connectDB = require('./utils/mongodb.js');
const authRouter = require('./routes/auth.routes.js');
const userRouter = require('./routes/user.routes.js');
const imageRoutes = require('./routes/image.routes.js');
var rekognitionRoutes = require("./routes/aiRecognition.routes.js");
var app = express();

// CORS configuration
const corsOptions = {
    origin: "*"
};

app.use(cors(corsOptions));

app.use(bodyParser.json());

var PORT = 8000 ;

app.get("/" , (req , res) => {
    res.json({
        message: "server"
    })
})

app.use('/api/auth', authRouter);
app.use('/api/user', userRouter);
app.use('/api/image', imageRoutes);
app.use("/api/rekognition" , rekognitionRoutes);

// Connect to MongoDB before starting the server
connectDB().then(() => {
    console.log(`Server is running on port ${PORT}`);
}).catch(err => {
    console.error('Failed to connect to MongoDB', err);
});

module.exports = app;