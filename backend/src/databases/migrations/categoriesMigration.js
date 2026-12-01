import mongoose from "mongoose";

const categoriesMigration = {
  
  name: {
    type: String,
    required: [true, "Category name is required"],
    min: [2, "Category name must be at least 2 characters"],
    max: [50, "Category name cannot exceed 50 characters"],
  },

  slug: {
    type: String,
    required: true,
    unique: true,
  },

  description: {
    type: String,
    default: "",
  },

  parentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "categories",
    default: null,
  },

  isActive: {
    type: Boolean,
    default: true,
  },
};

export default categoriesMigration;
