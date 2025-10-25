import { Box, CircularProgress, Container, Typography } from "@mui/material";
import { useAppSelector } from "./app/hooks";
import { selectLogoutLoading } from "./features/users/usersSlice";
import AppToolbar from "./components/UI/AppToolbar/AppToolbar";
import { Route, Routes } from "react-router-dom";
import Register from "./features/users/Register";
import Login from "./features/users/Login";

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
          <Route path="/" element={<Typography>Main page</Typography>} />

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
