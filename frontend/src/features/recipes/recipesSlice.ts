import { createSlice } from "@reduxjs/toolkit";
import type { IRecipe } from "../../types";
import {
  createRecipe,
  deleteRecipe,
  fetchOneRecipe,
  fetchRecipes,
} from "./recipesThunks";

interface RecipesState {
  items: IRecipe[];
  recipe: IRecipe | null;
  fetchRecipesLoading: boolean;
  fetchRecipeLoading: boolean;
  createLoading: boolean;
  deleteLoading: boolean | string;
}

const initialState: RecipesState = {
  items: [],
  recipe: null,
  fetchRecipesLoading: false,
  fetchRecipeLoading: false,
  createLoading: false,
  deleteLoading: false,
};

const recipesSlice = createSlice({
  name: "recipes",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchRecipes.pending, (state) => {
        state.fetchRecipesLoading = true;
      })
      .addCase(fetchRecipes.fulfilled, (state, { payload: recipes }) => {
        state.fetchRecipesLoading = false;
        state.items = recipes;
      })
      .addCase(fetchRecipes.rejected, (state) => {
        state.fetchRecipesLoading = false;
      });

    builder
      .addCase(fetchOneRecipe.pending, (state) => {
        state.fetchRecipeLoading = true;
      })
      .addCase(fetchOneRecipe.fulfilled, (state, { payload: recipe }) => {
        state.fetchRecipeLoading = false;
        state.recipe = recipe;
      })
      .addCase(fetchOneRecipe.rejected, (state) => {
        state.fetchRecipeLoading = false;
      });

    builder
      .addCase(createRecipe.pending, (state) => {
        state.createLoading = true;
      })
      .addCase(createRecipe.fulfilled, (state) => {
        state.createLoading = false;
      })
      .addCase(createRecipe.rejected, (state) => {
        state.createLoading = false;
      });

    builder
      .addCase(deleteRecipe.pending, (state, { meta }) => {
        state.deleteLoading = meta.arg;
      })
      .addCase(deleteRecipe.fulfilled, (state) => {
        state.deleteLoading = false;
      })
      .addCase(deleteRecipe.rejected, (state) => {
        state.deleteLoading = false;
      });
  },
  selectors: {
    selectRecipes: (state) => state.items,
    selectRecipe: (state) => state.recipe,
    selectRecipesFetchLoading: (state) => state.fetchRecipesLoading,
    selectRecipeFetchLoading: (state) => state.fetchRecipeLoading,
    selectRecipeCreateLoading: (state) => state.createLoading,
    selectRecipeDeleteLoading: (state) => state.deleteLoading,
  },
});

export const recipesReducer = recipesSlice.reducer;
export const {
  selectRecipes,
  selectRecipe,
  selectRecipesFetchLoading,
  selectRecipeFetchLoading,
  selectRecipeCreateLoading,
  selectRecipeDeleteLoading,
} = recipesSlice.selectors;
