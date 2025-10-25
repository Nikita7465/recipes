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

export const deleteComment = createAsyncThunk<
  void,
  Pick<CommentMutation, "recipeId"> & { commentId: string }
>("comments/delete", async (commentData) => {
  const { recipeId, commentId } = commentData;
  await apiUrl.delete(`/recipes/${recipeId}/comments/${commentId}`);
});
