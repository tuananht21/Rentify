import mongoose from "mongoose";
import notificationMigration from "../databases/migrations/notificationMigration.js";

const notificationSchema = new mongoose.Schema(notificationMigration, {
  timestamps: true,
  versionKey: false,
});

const notificationModel = mongoose.model("notifications", notificationSchema);

export default notificationModel;
