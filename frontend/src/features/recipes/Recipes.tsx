import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { selectUser } from "../users/usersSlice";
import {
  selectRecipeDeleteLoading,
  selectRecipes,
  selectRecipesFetchLoading,
} from "./recipesSlice";
import { useEffect } from "react";
import { deleteRecipe, fetchRecipes } from "./recipesThunks";
import {
  Box,
  Button,
  CircularProgress,
  Stack,
  Typography,
} from "@mui/material";
import RecipeItem from "./components/RecipeItem";
import { Link, useParams } from "react-router-dom";

const Recipes = () => {
  const dispatch = useAppDispatch();

  const user = useAppSelector(selectUser);

  const recipes = useAppSelector(selectRecipes);
  const isLoading = useAppSelector(selectRecipesFetchLoading);
  const isDeleteLoading = useAppSelector(selectRecipeDeleteLoading);

  const { userId } = useParams();

  useEffect(() => {
    dispatch(fetchRecipes(userId ? userId : undefined));
  }, [dispatch, userId]);

  const handleRecipeDelete = async (id: string) => {
    await dispatch(deleteRecipe(id));
    await dispatch(fetchRecipes(userId ? userId : undefined));
  };

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" mt={4}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box py={2}>
      <Stack direction="row" spacing={1} justifyContent="space-between">
        {userId && recipes.length > 0 && (
          <Typography variant="h5">
            {recipes[0]?.author.displayName}'s recipes
          </Typography>
        )}

        <Box />

        {userId === user?._id && (
          <Button
            variant="contained"
            component={Link}
            to="/recipes/new"
            sx={{ textAlign: "center", marginLeft: "auto" }}
          >
            Add new recipe
          </Button>
        )}
      </Stack>

      {recipes.length === 0 && (
        <Typography variant="h3" textAlign="center">
          No Recipes
        </Typography>
      )}

      <Box
        display="flex"
        flexWrap="wrap"
        justifyContent="center"
        gap={2}
        py={2}
      >
        {recipes.map((recipe) => (
          <RecipeItem
            filter={userId ? "user" : "all"}
            recipeData={recipe}
            userId={user?._id}
            deleteLoading={isDeleteLoading}
            onDelete={handleRecipeDelete}
            key={recipe._id}
          />
        ))}
      </Box>
    </Box>
  );
};

export default Recipes;
