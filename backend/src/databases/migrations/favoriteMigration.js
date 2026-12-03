import mongoose from "mongoose";

const favoriteMigration = {
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "users",
    required: [true, "User is required"],
  },

  roomId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "room",
    required: [true, "Room is required"],
  },
};

export default favoriteMigration;