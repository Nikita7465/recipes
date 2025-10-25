import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { selectUser } from "../users/usersSlice";
import {
  selectRecipeDeleteLoading,
  selectRecipes,
  selectRecipesFetchLoading,
} from "./recipesSlice";
import { useEffect } from "react";
import { fetchRecipes } from "./recipesThunks";
import { Box, CircularProgress, Typography } from "@mui/material";
import RecipeItem from "./components/RecipeItem";
import { useParams } from "react-router-dom";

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

  const handleRecipeDelete = (id: string) => {};

  return (
    <Box display="flex" flexWrap="wrap" justifyContent="center" gap={2} py={2}>
      {isLoading && (
        <Box display="flex" justifyContent="center" mt={4}>
          <CircularProgress />
        </Box>
      )}

      {!isLoading && recipes.length === 0 && (
        <Typography variant="h3">No Recipes</Typography>
      )}

      {!isLoading &&
        recipes.map((recipe) => (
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
  );
};

export default Recipes;
