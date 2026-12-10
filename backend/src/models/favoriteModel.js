import mongoose from "mongoose";
import favoriteMigration from "../databases/migrations/favoriteMigration.js";

const favoriteSchema = new mongoose.Schema(favoriteMigration, {
  timestamps: true,
  versionKey: false,
});

// tránh một người dùng yêu thích cùng một phòng nhiều lần
favoriteSchema.index({ userId: 1, roomId: 1 }, { unique: true });

const favoriteModel = mongoose.model("favorites", favoriteSchema);

export default favoriteModel;
//