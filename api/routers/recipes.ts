import express from "express";
import User from "../models/User";
import Recipe from "../models/Recipe";

const recipesRouter = express.Router();

recipesRouter.get("/", async (req, res, next) => {
  try {
    const userId = req.query.user;

    let filter = {};

    if (userId) {
      filter = { author: userId };
    }

    const recipes = await Recipe.find(filter);

    res.send(recipes);
  } catch (error) {
    next(error);
  }
});

recipesRouter.get("/:id", async (req, res, next) => {
  try {
    const recipe = await Recipe.findById(req.params.id);

    if (!recipe) {
      return res.status(404).send({ error: "Recipe not found" });
    }

    res.send(recipe);
  } catch (error) {
    next(error);
  }
});

export default recipesRouter;
