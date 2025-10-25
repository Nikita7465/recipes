import React, { useState } from "react";
import type { RegisterMutation } from "../../types";
import { Box, Button, Link, Stack, TextField, Typography } from "@mui/material";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { selectRegisterError, selectRegisterLoading } from "./usersSlice";
import { register } from "./usersThunks";

const Register = () => {
  const dispatch = useAppDispatch();
  const loading = useAppSelector(selectRegisterLoading);
  const error = useAppSelector(selectRegisterError);
  const navigate = useNavigate();

  const [userData, setUserData] = useState<RegisterMutation>({
    username: "",
    password: "",
    displayName: "",
  });

  const getFielError = (fieldName: string) => {
    return error?.errors[fieldName]?.message;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setUserData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      await dispatch(register(userData)).unwrap();
      navigate("/");
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <Box
      sx={{
        mt: 4,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <Typography component="h1" variant="h5">
        Sign up
      </Typography>
      <Box
        component="form"
        width="100%"
        maxWidth="500px"
        sx={{ my: 3 }}
        onSubmit={handleSubmit}
      >
        <Stack spacing={2}>
          <TextField
            required
            label="Username"
            name="username"
            value={userData.username}
            onChange={handleChange}
            error={Boolean(getFielError("username"))}
            helperText={getFielError("username")}
          />
          <TextField
            type="password"
            required
            label="Password"
            name="password"
            value={userData.password}
            onChange={handleChange}
            error={Boolean(getFielError("password"))}
            helperText={getFielError("password")}
          />
          <TextField
            required
            label="Display name"
            name="displayName"
            value={userData.displayName}
            onChange={handleChange}
            error={Boolean(getFielError("displayName"))}
            helperText={getFielError("displayName")}
          />

          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={{
              mb: 2,
            }}
            loading={loading}
          >
            Sign up
          </Button>
        </Stack>
      </Box>
      <Link component={RouterLink} to="/login">
        Already have an account? Sign in
      </Link>
    </Box>
  );
};

export default Register;
