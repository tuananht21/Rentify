import mongoose from "mongoose";
import chatMigration from "../databases/migrations/chatMigration.js";

const chatSchema = new mongoose.Schema(chatMigration, {
  timestamps: true,
  versionKey: false,
});

const chatModel = mongoose.model("chats", chatSchema);

export default chatModel;
