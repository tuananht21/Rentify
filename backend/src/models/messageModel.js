import mongoose from "mongoose";
import messageMigration from "../databases/migrations/messageMigration.js";

const messageSchema = new mongoose.Schema(messageMigration, {
  timestamps: true,
  versionKey: false,
});

const messageModel = mongoose.model("messages", messageSchema);

export default messageModel;
