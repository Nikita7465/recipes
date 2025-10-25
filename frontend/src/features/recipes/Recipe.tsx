import { useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { selectRecipe, selectRecipeFetchLoading } from "./recipesSlice";
import { API_URL } from "../../constants";
import { useEffect } from "react";
import { fetchOneRecipe } from "./recipesThunks";
import { Box, CircularProgress, Stack, Typography } from "@mui/material";
import CommentItem from "../comments/components/CommentItem";

const Recipe = () => {
  const dispatch = useAppDispatch();

  const recipe = useAppSelector(selectRecipe);
  const isLoading = useAppSelector(selectRecipeFetchLoading);

  const { recipeId } = useParams() as { recipeId: string };

  useEffect(() => {
    dispatch(fetchOneRecipe(recipeId));
  }, [dispatch, recipeId]);

  const imageUrl = API_URL + "images/" + recipe?.image;

  const handleCommentDelete = async (id: string) => {};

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

      {recipe?.comments.length === 0 && (
        <Typography variant="h6">No comments</Typography>
      )}

      <Stack>
        {recipe?.comments.map((comment) => (
          <CommentItem comment={comment} onDelete={handleCommentDelete} />
        ))}
      </Stack>
    </Stack>
  );
};

export default Recipe;
