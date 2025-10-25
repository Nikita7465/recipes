import { Box, CircularProgress, Container, Typography } from "@mui/material";
import { useAppSelector } from "./app/hooks";
import { selectLogoutLoading } from "./features/users/usersSlice";
import AppToolbar from "./components/UI/AppToolbar/AppToolbar";
import { Route, Routes } from "react-router-dom";
import Register from "./features/users/Register";
import Login from "./features/users/Login";
import Recipes from "./features/recipes/Recipes";
import NewRecipe from "./features/recipes/NewRecipe";
import Recipe from "./features/recipes/Recipe";

const App = () => {
  const isLoading = useAppSelector(selectLogoutLoading);

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" mt={4}>
        <CircularProgress />
      </Box>
    );
  }
  return (
    <>
      <AppToolbar />

      <Container maxWidth="xl" component="main">
        <Routes>
          <Route path="/" element={<Recipes />} />
          <Route path="/recipes" element={<Recipes />} />
          <Route path="/user-recipes/:userId" element={<Recipes />} />
          <Route path="/recipes/:recipeId" element={<Recipe />} />
          <Route path="/recipes/new" element={<NewRecipe />} />

          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route
            path="*"
            element={
              <Typography variant="h1" textAlign="center" mt={10}>
                Page not found
              </Typography>
            }
          />
        </Routes>
      </Container>
    </>
  );
};

export default App;
