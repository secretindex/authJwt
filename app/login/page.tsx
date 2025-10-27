"use client";

import { TextField, Button, Paper, Snackbar } from "@mui/material";
import { LogIn } from "lucide-react";
import { useActionState } from "react";
import { login } from "./actions";
import { useFormStatus } from "react-dom";

const LoginPage = () => {
  const [state, loginAction] = useActionState(login, undefined);

  return (
    <div className="w-full flex flex-col justify-center items-center h-screen">
      <Paper sx={{ padding: "1.3rem", width: "30%" }} elevation={3}>
        <form action={loginAction} className="flex flex-col gap-2">
          <div>
            <h1 className="text-xl text-center font-bold">Login</h1>
            {state?.error && (<p>{ state.error.toString() }</p>) }
          </div>
          <div>
            <TextField
              label="E-mail"
              fullWidth
              name="email"
              id="email"
              size="small"
              variant="standard"
            />
          </div>
          <div>
            <TextField
              label="Password"
              fullWidth
              name="password"
              id="password"
              size="small"
              type="password"
              variant="standard"
            />
          </div>
          <div>
            <Button
              fullWidth
              type="submit"
              sx={{ display: "flex", gap: "0.5rem" }}
              variant="contained"
            >
              <LogIn size={14} />
              Login
            </Button>
          </div>
        </form>
        <Snackbar></Snackbar>
      </Paper>
    </div>
  );
};

const SubmitButton = () => {
  const { pending } = useFormStatus()
  return (
    <>
      <Button
        disabled={pending}
        fullWidth
        sx={{ display: "flex", gap: "0.5rem" }}
        variant="contained"
        type="submit"
      >
        <LogIn size={14} />
        Login
      </Button>
    </>
  );
};

export default LoginPage;
