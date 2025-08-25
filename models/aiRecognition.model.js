const mongoose = require('mongoose');

const rekognitionResultSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    labels: [
        {
            Name: String,
            Confidence: Number
        }
    ],
    imageName: String,
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('RekognitionResult', rekognitionResultSchema);