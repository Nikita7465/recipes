import { Box, Button } from "@mui/material";
import { NavLink } from "react-router-dom";

const AnonymousMenu = () => {
  return (
    <Box>
      <Button component={NavLink} to={"/register"} color="inherit">
        Sign Up
      </Button>
      <Button component={NavLink} to={"/login"} color="inherit">
        Sign In
      </Button>
    </Box>
  );
};

export default AnonymousMenu;
