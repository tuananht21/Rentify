import mongoose from "mongoose";
import reportMigration from "../databases/migrations/reportMigration.js";

const reportSchema = new mongoose.Schema(reportMigration, {
  timestamps: true,
  versionKey: false,
});

const reportModel = mongoose.model("reports", reportSchema);

export default reportModel;
