import { createSlice } from "@reduxjs/toolkit";
import { createComment, deleteComment } from "./commentsThunks";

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

    builder
      .addCase(deleteComment.pending, (state, { meta }) => {
        state.deleteLoading = meta.arg.commentId;
      })
      .addCase(deleteComment.fulfilled, (state) => {
        state.deleteLoading = false;
      })
      .addCase(deleteComment.rejected, (state) => {
        state.deleteLoading = false;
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
