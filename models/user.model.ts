import mongoose, { Schema } from "mongoose";
import { IUser } from "../src/interface/user.interface";

const userSchema: Schema = new Schema({
    first_name: { type: String, required: true },
    interest: { type: String, required: true },
    dob: { type: String, required: true },
    email: { type: String, required: true },
    sessionId: { type: String, required: true },

}, { timestamps: true });

const User = mongoose.model<IUser>("User", userSchema);
export default User;