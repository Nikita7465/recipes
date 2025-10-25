import { createAsyncThunk } from "@reduxjs/toolkit";
import type { IRecipe, RecipeInput } from "../../types";
import apiUrl from "../../axiosApi";

export const fetchRecipes = createAsyncThunk<IRecipe[], string | undefined>(
  "recipes/fetchAll",
  async (userId) => {
    const { data: recipes } = await apiUrl.get<IRecipe[]>("/recipes", {
      params: { user: userId },
    });

    return recipes;
  }
);

export const fetchOneRecipe = createAsyncThunk<IRecipe, string>(
  "recipes/fetchOne",
  async (id) => {
    const { data: recipe } = await apiUrl.get<IRecipe>(`/recipes/${id}`);
    return recipe;
  }
);

export const createRecipe = createAsyncThunk<IRecipe, RecipeInput>(
  "recipes/create",
  async (recipeData) => {
    const formData = new FormData();

    formData.append("title", recipeData.title);
    formData.append("recipe", recipeData.recipe);

    if (recipeData.image) {
      formData.append("image", recipeData.image);
    }

    const { data: recipe } = await apiUrl.post<IRecipe>("/recipes", formData);

    return recipe;
  }
);

export const deleteRecipe = createAsyncThunk<void, string>(
  "recipes/delete",
  async (recipeId) => {
    await apiUrl.delete(`/recipes/${recipeId}`);
  }
);
