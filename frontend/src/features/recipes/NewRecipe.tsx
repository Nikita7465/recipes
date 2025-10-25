import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { selectUser } from "../users/usersSlice";
import { selectRecipeCreateLoading } from "./recipesSlice";
import { useEffect } from "react";
import type { RecipeInput } from "../../types";
import { createRecipe } from "./recipesThunks";
import RecipeForm from "./components/RecipeForm";
import { Typography } from "@mui/material";

const NewRecipe = () => {
  const dispatch = useAppDispatch();

  const user = useAppSelector(selectUser);
  const isLoading = useAppSelector(selectRecipeCreateLoading);

  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate("/login");
    }
  }, [navigate, user]);

  const handleSubmit = async (cocktailData: RecipeInput) => {
    await dispatch(createRecipe(cocktailData)).unwrap();
    navigate("/");
  };

  return (
    <>
      <Typography variant="h5" pt={1}>
        Add new recipe
      </Typography>
      <RecipeForm onSubmit={handleSubmit} loading={isLoading} />
    </>
  );
};

export default NewRecipe;
