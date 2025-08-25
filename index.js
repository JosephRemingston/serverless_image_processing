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
const getSecrets = require("./utils/aws-secrets.js");
var app = express();

// CORS configuration
const corsOptions = {
    origin: 'https://serverless-image-processing-fronten-ten.vercel.app', // Replace with your frontend domain in production
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'Access-Control-Allow-Origin'],
    credentials: true
};

app.use(cors(corsOptions));

var secrets = getSecrets();
AWS.config.update({
    accessKeyId : secrets.AWS_ACCESSKEY,
    secretAccessKey : secrets.AWS_SECRETACCESSKEY,
    region : "ap-south-1"
});
var cognito = new AWS.CognitoIdentityServiceProvider({ region: "ap-south-1" });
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
const startServer = async () => {
    try {
        await connectDB();
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
};

startServer();
