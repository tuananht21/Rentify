import mongoose from "mongoose";

const notificationMigration = {
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "users",
    required: [true, "User is required"],
  },

  title: {
    type: String,
    required: [true, "Notification title is required"],
    trim: true,
    max: [100, "Title cannot exceed 100 characters"],
  },

  content: {
    type: String,
    required: [true, "Notification content is required"],
    trim: true,
    maxlength: [500, "Content cannot exceed 500 characters"],
  },

  type: {
    type: String,
    enum: ["booking", "message", "room", "system"],
    required: [true, "Notification type is required"],
  }, 
  referenceId: {
    type: mongoose.Schema.Types.ObjectId,
    default: null,
  },

  isRead: {
    type: Boolean,
    default: false,
  },
};

export default notificationMigration;