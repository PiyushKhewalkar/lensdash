import mongoose, { Schema } from "mongoose"

const customerSchema: Schema = new Schema(
  {
    storeId: {
      type: Schema.Types.ObjectId,
      ref: "Store",
      required: true,
      index: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    phone: {
      type: String,
      required: true,
      trim: true,
    },

    lastOrderAt: {
      type: Date,
    },

    totalOrders: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
)

// 🔴 Prevent duplicate customers in same store
customerSchema.index({ storeId: 1, phone: 1 }, { unique: true })

const Customer = mongoose.model("Customer", customerSchema)

export default Customer