import { createAsyncThunk } from "@reduxjs/toolkit";
import type { IRecipe } from "../../types";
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
