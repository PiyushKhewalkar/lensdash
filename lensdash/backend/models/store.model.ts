import mongoose, { Schema } from "mongoose"

const storeSchema: Schema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    phone: {
      type: String,
      trim: true,
    },
    address: {
      type: String,
      trim: true,
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    defaultDeliveryDays: {
      type: Number,
      default: 3,
    },
  },
  { timestamps: true }
)

const Store = mongoose.model("Store", storeSchema)

export default Store