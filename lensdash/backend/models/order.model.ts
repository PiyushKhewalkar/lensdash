import mongoose, { Schema } from "mongoose"

const orderSchema: Schema = new Schema(
  {
    storeId: {
      type: Schema.Types.ObjectId,
      ref: "Store",
      required: true,
      index: true,
    },

    customerId: {
      type: Schema.Types.ObjectId,
      ref: "Customer",
      required: true,
    },

    // Snapshot (no joins needed for UI)
    customerName: {
      type: String,
      required: true,
      trim: true,
    },

    customerPhone: {
      type: String,
      required: true,
      trim: true,
    },

    deliveryDate: {
      type: Date,
      required: true,
    },

    status: {
      type: String,
      enum: ["pending", "ready"],
      default: "pending",
      index: true,
    },

    lensDetails: {
      leftEye: {
        sph: String,
        cyl: String,
        axis: String,
        add: String,
      },
      rightEye: {
        sph: String,
        cyl: String,
        axis: String,
        add: String,
      },
      lensType: String, // e.g., Single Vision, Bifocal, Progressive
      frameName: String,
    },

    notes: {
      type: String,
      trim: true,
    },

    notifications: {
      createdSent: {
        type: Boolean,
        default: false,
      },
      readySent: {
        type: Boolean,
        default: false,
      },
    },
  },
  { timestamps: true }
)

// Useful indexes
orderSchema.index({ storeId: 1, createdAt: -1 })
orderSchema.index({ storeId: 1, customerPhone: 1 })

const Order = mongoose.model("Order", orderSchema)

export default Order