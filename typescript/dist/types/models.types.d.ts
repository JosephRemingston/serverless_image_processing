import { Document, Types } from 'mongoose';
export interface IUser extends Document {
    _id: Types.ObjectId;
    username: string;
    email: string;
    createdAt: Date;
    updatedAt: Date;
}
export interface IUserInput {
    username: string;
    email: string;
}
export interface ILabel {
    Name: string;
    Confidence: number;
}
export interface IRekognitionResult extends Document {
    _id: Types.ObjectId;
    userId: Types.ObjectId;
    labels: ILabel[];
    imageName: string;
    createdAt: Date;
}
export interface IRekognitionResultInput {
    userId: string | Types.ObjectId;
    labels: ILabel[];
    imageName: string;
}
//# sourceMappingURL=models.types.d.ts.map