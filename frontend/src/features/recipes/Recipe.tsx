import { useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { selectRecipe, selectRecipeFetchLoading } from "./recipesSlice";
import { API_URL } from "../../constants";
import { useEffect } from "react";
import { fetchOneRecipe } from "./recipesThunks";
import { Box, CircularProgress, Stack, Typography } from "@mui/material";
import CommentItem from "../comments/components/CommentItem";
import CommentForm from "../comments/components/CommentForm";
import {
  selectCommentCreateLoading,
  selectCommentDeleteLoading,
} from "../comments/commentsSlice";
import { createComment, deleteComment } from "../comments/commentsThunks";
import { selectUser } from "../users/usersSlice";

const Recipe = () => {
  const dispatch = useAppDispatch();

  const user = useAppSelector(selectUser);

  const recipe = useAppSelector(selectRecipe);
  const isLoading = useAppSelector(selectRecipeFetchLoading);
  const isCommentCreateLoading = useAppSelector(selectCommentCreateLoading);
  const isCommentDeleteLoading = useAppSelector(selectCommentDeleteLoading);

  const { recipeId } = useParams() as { recipeId: string };

  useEffect(() => {
    dispatch(fetchOneRecipe(recipeId));
  }, [dispatch, recipeId]);

  const imageUrl = API_URL + "images/" + recipe?.image;

  const handleSubmit = async (text: string) => {
    await dispatch(createComment({ recipeId, text }));
    await dispatch(fetchOneRecipe(recipeId));
  };

  const handleCommentDelete = async (commentId: string) => {
    await dispatch(deleteComment({ recipeId, commentId }));
    await dispatch(fetchOneRecipe(recipeId));
  };

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" mt={4}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Stack>
      <Stack py={2} spacing={3} direction="row">
        <img
          src={imageUrl}
          alt={recipe?.title}
          width={400}
          style={{
            borderRadius: 8,
          }}
        />

        <Stack spacing={1}>
          <Typography variant="h4">{recipe?.title}</Typography>

          <Typography variant="body1">{recipe?.recipe}</Typography>
        </Stack>
      </Stack>

      <Typography variant="h4">Comments</Typography>

      {user ? (
        <CommentForm onSubmit={handleSubmit} loading={isCommentCreateLoading} />
      ) : (
        <Typography pb={2} variant="h6">
          Login to leave comment
        </Typography>
      )}

      {recipe?.comments.length === 0 && (
        <Typography variant="h6">No comments</Typography>
      )}

      <Stack spacing={2} pt={1} pb={3}>
        {recipe?.comments.map((comment) => (
          <CommentItem
            userId={user?._id}
            recipeAuthorId={recipe.author._id}
            comment={comment}
            loading={isCommentDeleteLoading}
            onDelete={handleCommentDelete}
            key={comment._id}
          />
        ))}
      </Stack>
    </Stack>
  );
};

export default Recipe;
