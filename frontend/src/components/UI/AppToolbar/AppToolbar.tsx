import {
  AppBar,
  CircularProgress,
  styled,
  Toolbar,
  Typography,
} from "@mui/material";
import { Link } from "react-router-dom";
import { useAppSelector } from "../../../app/hooks";
import {
  selectLoginLoading,
  selectUser,
} from "../../../features/users/usersSlice";
import AnonymousMenu from "./AnonymousMenu";
import UserMenu from "./UserMenu";

const AppToolbar = () => {
  const user = useAppSelector(selectUser);
  const isLoading = useAppSelector(selectLoginLoading);

  const StyledLink = styled(Link)({
    color: "inherit",
    textDecoration: "none",
    "&:hover": {
      color: "inherit",
    },
  });

  let menu = <AnonymousMenu />;

  if (user) {
    menu = <UserMenu user={user} />;
  }

  return (
    <AppBar position="sticky">
      <Toolbar sx={{ justifyContent: "space-between" }}>
        <Typography
          variant="h6"
          component="div"
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          sx={{
            width: "100%",
            display: "flex",
            gap: 1,
          }}
        >
          <StyledLink to={"/"}>Recipe place</StyledLink>

          {isLoading ? <CircularProgress color="inherit" /> : menu}
        </Typography>
      </Toolbar>
    </AppBar>
  );
};

export default AppToolbar;
