 import mongoose from "mongoose";

const productSchema = mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User",
    },

    name: {
      type: String,
      required: [true, "add the product name"],
      trim: true,
    },

    category: {
      type: String,
      required: [true, "add the category"],
    },

    // ✅ Manufacturers (who made it)
    manufacturers: {
      type: [
        {
          name: { type: String, required: true, trim: true },
          allocation: { type: Number, default: 0, min: 0 }, // informational split
        },
      ],
      default: [],
    },

    modalNo: {
      type: String,
    },

    location: {
      type: String,
      trim: true,
    },

rowLabel: {
  type: String,
  default: "",
  trim: true,
},

   
    // ✅ Suppliers (who we bought it from)
    suppliers: {
      type: [
        {
          name: { type: String, required: true, trim: true },
          allocation: { type: Number, default: 0, min: 0 }, // informational split
        },
      ],
      default: [],
    },


    // ✅ SUPPLIER NICKNAMES
    supplierNicknames: {
      type: [
        {
          supplier: {
            type: String,
            required: true,
            trim: true,
          },
          nickname: {
            type: String,
            required: true,
            trim: true,
          },
        },
      ],
      default: [],
    },
   

    price: {
      type: Number,
      default: 0.0,
    },

    // ✅ MASTER STOCK (warehouse controlled)
    stock: {
      type: Number,
      default: 0,
      min: 0,
    },

    uom: {
      type: String,
      default: "PCS",
    },

    image: {
      type: String,
      default: "",
    },
// ✅ New multiple images field
images: {
  type: [String],
  default: [],
},

// Image search fingerprints
imageSearch: {
  type: [
    {
      _id: false,
      imageHash: String,
      model: String,
      embedding: {
        type: [Number],
        default: [],
      },
    },
  ],
  default: [],
  select: false,
},

   
    lowStockThreshold: {
      type: Number,
      default: 0,
      min: [0, "Low stock threshold cannot be negative"],
    },
  },
  { timestamps: true }
);



const Product = mongoose.model("Product", productSchema);

export default Product;
