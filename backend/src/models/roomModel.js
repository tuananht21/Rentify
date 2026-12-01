import mongoose from "mongoose";
import roomsMigration from "../databases/migrations/roomsMigrations.js";

const roomSchema = new mongoose.Schema(roomsMigration, {
  timestamps: true,
  versionKey: false,
});

const roomModel = mongoose.model("rooms", roomSchema);

export default roomModel;