import mongoose, { Schema, Document } from "mongoose";
import bcrypt from "bcryptjs";
import { requireEnv } from "../utils/requireEnv.util";
import { IUser } from "../v1/interfaces/user.interface";

const userSchema = new Schema<IUser>({
    first_name: {
        type: String,
        required: true
    },
    last_name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
    },
    phone: {
        type: String,
        required: true
    },
    role_id: {
        type: Schema.Types.ObjectId,
        ref: "Role",
    },
    profile_id: [{
        type: Schema.Types.ObjectId,
        ref: "Profile"
    }],
},
{ timestamps: true }
);

userSchema.pre("save", async function (next) {
    if (!this.isModified("password")) return next();
    const { SALT_ROUNDS } = requireEnv(["SALT_ROUNDS"]);
    const salt = await bcrypt.genSalt(Number(SALT_ROUNDS));
    this.password = await bcrypt.hash(this.password, salt);
    next();
});

export default mongoose.model<IUser>("User", userSchema);
