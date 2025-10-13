import mongoose, { Schema, Model } from 'mongoose';
import { IRekognitionResult, ILabel } from '../types/models.types';

const labelSchema = new Schema<ILabel>({
    Name: {
        type: String,
        required: true
    },
    Confidence: {
        type: Number,
        required: true,
        min: 0,
        max: 100
    }
}, { _id: false }); // Don't create _id for subdocuments

const rekognitionResultSchema = new Schema<IRekognitionResult>({
    userId: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    labels: [labelSchema],
    imageName: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

// Index for better query performance
rekognitionResultSchema.index({ userId: 1, createdAt: -1 });

const RekognitionResult: Model<IRekognitionResult> = mongoose.model<IRekognitionResult>('RekognitionResult', rekognitionResultSchema);

export = RekognitionResult;