import mongoose, { Schema, Document } from "mongoose";

interface IRole extends Document {
    title: string;
    permissions: string[];
    routes: string[];
    privilegies: string[];
}

const roleSchema = new Schema<IRole>({
    title: {
        type: String,
        required: true,
        unique: true
    },
    permissions: [{
        type: String,
        default: []
    }],
    routes: [{
        type: String,
        default: []
    }],
    privilegies: [{
        type: String,
        default: []
    }]

},
{ timestamps: true }
)

export default mongoose.model<IRole>("Role", roleSchema);