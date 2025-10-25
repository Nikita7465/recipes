import { Link as RouterLink, useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { useState } from "react";
import type { LoginMutation } from "../../types";
import {
  Alert,
  Box,
  Button,
  Link,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { selectLoginError, selectLoginLoading } from "./usersSlice";
import { googleLogin, login } from "./usersThunks";
import { GoogleLogin, type CredentialResponse } from "@react-oauth/google";

const Login = () => {
  const dispatch = useAppDispatch();
  const loading = useAppSelector(selectLoginLoading);
  const error = useAppSelector(selectLoginError);
  const navigate = useNavigate();

  const [userData, setUserData] = useState<LoginMutation>({
    username: "",
    password: "",
  });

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
      await dispatch(login(userData)).unwrap();
      navigate("/");
    } catch (e) {
      console.error(e);
    }
  };

  const googleLoginHandler = async (credentialResponse: CredentialResponse) => {
    if (credentialResponse.credential) {
      await dispatch(googleLogin(credentialResponse.credential)).unwrap();
      navigate("/");
    }
  };

  return (
    <Box
      sx={{
        mt: 8,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <Typography component="h1" variant="h5">
        Sign in
      </Typography>
      {error && (
        <Alert severity="error" sx={{ mt: 1 }}>
          {error.error}
        </Alert>
      )}

      <Box p={1}>
        <GoogleLogin onSuccess={googleLoginHandler} />
      </Box>

      <Box
        component="form"
        width="100%"
        maxWidth="500px"
        mt={1}
        mb={3}
        onSubmit={handleSubmit}
      >
        <Stack spacing={2}>
          <TextField
            required
            label="Username"
            name="username"
            value={userData.username}
            onChange={handleChange}
          />
          <TextField
            type="password"
            required
            label="Password"
            name="password"
            value={userData.password}
            onChange={handleChange}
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
            Sign in
          </Button>
        </Stack>
      </Box>
      <Link component={RouterLink} to="/register">
        Don't have an account? Register
      </Link>
    </Box>
  );
};

export default Login;
