import express from "express";
import Recipe from "../models/Recipe";
import auth, { RequestWithUser } from "../middlewares/auth";
import { imagesUpload } from "../multer";
import mongoose from "mongoose";

const recipesRouter = express.Router();

recipesRouter.get("/", async (req, res, next) => {
  try {
    const userId = req.query.user;

    let filter = {};

    if (userId) {
      filter = { author: userId };
    }

    const recipes = await Recipe.find(filter).populate("author", "displayName");

    res.send(recipes);
  } catch (error) {
    next(error);
  }
});

recipesRouter.get("/:id", async (req, res, next) => {
  try {
    const recipe = await Recipe.findById(req.params.id)
      .populate("author", "displayName")
      .populate("comments.author", "displayName");

    if (!recipe) {
      return res.status(404).send({ error: "Recipe not found" });
    }

    res.send(recipe);
  } catch (error) {
    next(error);
  }
});

recipesRouter.post(
  "/",
  auth,
  imagesUpload.single("image"),
  async (req, res, next) => {
    const user = (req as RequestWithUser).user;

    try {
      const recipe = await Recipe.create({
        author: user.id,
        title: req.body.title,
        recipe: req.body.recipe,
        image: req.file ? req.file.filename : undefined,
      });

      res.send(recipe);
    } catch (error) {
      if (error instanceof mongoose.Error.ValidationError) {
        return res.status(400).send({ error: error.message });
      }

      next(error);
    }
  }
);

recipesRouter.post("/:id/comments", auth, async (req, res, next) => {
  const user = (req as RequestWithUser).user;

  try {
    const recipe = await Recipe.findById(req.params.id);

    if (!recipe) {
      return res.status(404).send({ error: "Recipe not found" });
    }

    recipe.comments.push({
      author: user.id,
      text: req.body.text,
    });

    await recipe.save();

    res.send(recipe);
  } catch (error) {
    if (error instanceof mongoose.Error.ValidationError) {
      return res.status(400).send({ error: error.message });
    }

    next(error);
  }
});

recipesRouter.delete("/:id", auth, async (req, res, next) => {
  const user = (req as RequestWithUser).user;

  try {
    const recipe = await Recipe.findById(req.params.id);

    if (!recipe) {
      return res.status(404).send({ error: "Recipe not found" });
    }

    if (user.id !== recipe.author.toString()) {
      return res.status(403).send({ error: "Not enough permissions" });
    }

    await recipe.deleteOne();

    res.send({ message: "Recipe deleted successfully", recipe });
  } catch (error) {
    next(error);
  }
});

recipesRouter.delete(
  "/:recipeId/comments/:commentId",
  auth,
  async (req, res, next) => {
    const user = (req as RequestWithUser).user;

    try {
      const { recipeId, commentId } = req.params;
      const userId = user.id;

      const recipe = await Recipe.findById(recipeId);

      if (!recipe) {
        return res.status(404).send({ error: "Recipe not found" });
      }

      const comment = recipe.comments.id(commentId);

      if (!comment) {
        return res.status(404).send({ error: "Comment not found" });
      }

      const isRecipeAuthor = recipe.author.toString() === userId;
      const isCommentAuthor = comment.author.toString() === userId;

      if (!isRecipeAuthor && !isCommentAuthor) {
        return res.status(403).send({ error: "Not enough permissions" });
      }

      recipe.comments.pull(commentId);

      await recipe.save();

      res.send({ message: "Comment deleted successfully", comment });
    } catch (error) {
      next(error);
    }
  }
);

export default recipesRouter;
