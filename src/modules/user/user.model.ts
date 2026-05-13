import mongoose, { Document, Schema } from "mongoose";

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;

  refreshToken?: string;

  resetPasswordToken?: string;
  resetPasswordExpiry?: Date;
}

const userSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    password: {
      type: String,
      required: true,
    },

    refreshToken: String,

    resetPasswordToken: String,

    resetPasswordExpiry: Date,
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IUser>("User", userSchema);