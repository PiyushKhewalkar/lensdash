import mongoose, { Schema, Document } from "mongoose"

export interface IUser extends Document {
  name: string;
  phone: string;
  storeId: mongoose.Types.ObjectId;
}

const userSchema: Schema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    phone: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    storeId: {
      type: Schema.Types.ObjectId,
      ref: "Store",
      required: true,
    },
  },
  { timestamps: true }
)

const User = mongoose.model("User", userSchema)

export default User