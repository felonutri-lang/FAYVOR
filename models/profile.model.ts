import mongoose, { Schema } from "mongoose";

const profileSchema: Schema = new Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
    },
    answers: [{
         type: String,
          required: true,
      }]
});

const Profile = mongoose.model<IProfile>("Profile", profileSchema);
export default Profile;