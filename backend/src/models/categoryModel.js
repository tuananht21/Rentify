import mongoose from "mongoose";
import categoriesMigration from "../databases/migrations/categoriesMigration.js";

const categoriesSchema = new mongoose.Schema(categoriesMigration, {
  timestamps: true,
  versionKey: false,
});

const categoryModel = mongoose.model("categories", categoriesSchema);

export default categoryModel;
//