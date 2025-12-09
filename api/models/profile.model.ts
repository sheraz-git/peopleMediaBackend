import mongoose, { Schema, Document } from "mongoose";

interface IProfile extends Document {
    user_id: mongoose.Types.ObjectId;
    bio: string;
    avatar: string;
    address: string;
    age: number;
}

const profileSchema = new Schema<IProfile>(
    {
        user_id: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        bio: {
            type: String,
            default: "",
        },
        avatar: {
            type: String,
            default: "",
        },
        address: {
            type: String,
            default: "",
        },
        age: {
            type: Number,
            default: null,
        },
    },
    { timestamps: true }
);

export default mongoose.model<IProfile>("Profile", profileSchema);
