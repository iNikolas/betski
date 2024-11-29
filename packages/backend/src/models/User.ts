import { Document, Schema, model } from "mongoose";

export interface IUserDoc extends Document {
  address: string;
  email: string;
  name: string;
  refreshToken: string;
}

export const userSchema = new Schema<IUserDoc>(
  {
    address: { type: String, unique: true },
    email: {
      type: String,
      required: false,
      unique: true,
      lowercase: true,
      trim: true,
    },
    name: { type: String, required: false },
    refreshToken: { type: String, default: "" },
  },
  { timestamps: false }
);

export const UserModel = model<IUserDoc>("User", userSchema);
