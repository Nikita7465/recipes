import { createAsyncThunk } from "@reduxjs/toolkit";
import type { CommentMutation } from "../../types";
import apiUrl from "../../axiosApi";

export const createComment = createAsyncThunk<void, CommentMutation>(
  "comments/create",
  async (commentData) => {
    const { recipeId, text } = commentData;
    await apiUrl.post(`/recipes/${recipeId}/comments`, { text });
  }
);
