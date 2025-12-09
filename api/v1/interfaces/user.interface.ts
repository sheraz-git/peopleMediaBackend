import mongoose from "mongoose";

export interface IUser extends Document {
    first_name: string;
    last_name: string;
    email: string;
    password: string;
    phone: string;
    role_id?: mongoose.Types.ObjectId;
    profile_id?: mongoose.Types.ObjectId[];
}

export interface IAuthUser extends Document {
    first_name: string;
    last_name: string;
}
