import mongoose, { Schema } from "mongoose";
import User from "./User";

const CommentSchema = new Schema({
  author: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true,
    validate: {
      validator: async function (value: string): Promise<boolean> {
        const user = await User.findById(value);
        return Boolean(user);
      },
      message: "User not found",
    },
  },
  text: {
    type: String,
    required: true,
  },
});

const RecipeSchema = new Schema({
  author: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true,
    validate: {
      validator: async function (value: string): Promise<boolean> {
        const user = await User.findById(value);
        return Boolean(user);
      },
      message: "User not found",
    },
  },
  title: {
    type: String,
    required: true,
    trim: true,
  },
  recipe: {
    type: String,
    required: true,
    trim: true,
  },
  image: {
    type: String,
    required: true,
  },
  comments: {
    type: [CommentSchema],
    default: [],
  },
});

const Recipe = mongoose.model("Recipe", RecipeSchema);
export default Recipe;
