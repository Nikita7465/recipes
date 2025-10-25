import { createSlice } from "@reduxjs/toolkit";
import { createComment } from "./commentsThunks";

interface CommentsState {
  createLoading: boolean;
  deleteLoading: boolean | string;
}

const initialState: CommentsState = {
  createLoading: false,
  deleteLoading: false,
};

const commentsSlice = createSlice({
  name: "comments",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(createComment.pending, (state) => {
        state.createLoading = true;
      })
      .addCase(createComment.fulfilled, (state) => {
        state.createLoading = false;
      })
      .addCase(createComment.rejected, (state) => {
        state.createLoading = false;
      });
  },
  selectors: {
    selectCommentCreateLoading: (state) => state.createLoading,
    selectCommentDeleteLoading: (state) => state.deleteLoading,
  },
});

export const commentsReducer = commentsSlice.reducer;

export const { selectCommentCreateLoading, selectCommentDeleteLoading } =
  commentsSlice.selectors;
