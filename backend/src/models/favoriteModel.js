import mongoose from "mongoose";
import favoriteMigration from "../databases/migrations/favoriteMigration.js";

const favoriteSchema = new mongoose.Schema(favoriteMigration, {
  timestamps: true,
  versionKey: false,
});

const favoriteModel = mongoose.model("favorites", favoriteSchema);

export default favoriteModel;
