import mongoose from "mongoose";

interface IProfile {
  userId: mongoose.Schema.Types.ObjectId;
  answers: string[];
}

export { IProfile }