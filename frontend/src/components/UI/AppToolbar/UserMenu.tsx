import type React from "react";
import type { User } from "../../../types";
import { useState } from "react";
import { Box, Button, Menu, MenuItem } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import { useAppDispatch } from "../../../app/hooks";
import { logout } from "../../../features/users/usersThunks";

interface UserMenuProps {
  user: User;
}

const UserMenu: React.FC<UserMenuProps> = ({ user }) => {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleClick = (e: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(e.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = async () => {
    await dispatch(logout());
    navigate("/login");
  };

  return (
    <Box>
      <Button
        onClick={handleClick}
        color="inherit"
        sx={{ gap: 2, textTransform: "none" }}
      >
        Hello {user.displayName}
      </Button>

      <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleClose}>
        <MenuItem component={Link} to="/recipes/new" onClick={handleClose}>
          New recipe
        </MenuItem>
        <MenuItem
          component={Link}
          to={`/user-recipes/${user._id}`}
          onClick={handleClose}
        >
          My recipes
        </MenuItem>

        <MenuItem onClick={handleLogout}>Logout</MenuItem>
      </Menu>
    </Box>
  );
};

export default UserMenu;
