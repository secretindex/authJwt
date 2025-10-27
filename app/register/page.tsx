"use client";

import { Button, TextField } from "@mui/material";
import { LogIn } from "lucide-react";

const RegisterPage = () => {
  return (
    <div className="w-full flex flex-col justify-center items-center h-screen">
      <div className="flex flex-col gap-2 w-2/5 rounded-md shadow-md border-[1px] border-stone-600/30 p-6">
        <form className="flex flex-col gap-2">
          <div>
            <h1 className="text-xl text-center font-bold">Register</h1>
          </div>
          <div>
            <TextField
              label="E-mail"
              fullWidth
              size="small"
              variant="standard"
            />
          </div>
          <div>
            <TextField
              label="Password"
              fullWidth
              size="small"
              type="password"
              variant="standard"
            />
          </div>
          <div>
            <TextField
              label="Confirm password"
              fullWidth
              size="small"
              variant="standard"
            />
          </div>
          <div>
            <Button fullWidth sx={{ display: "flex", gap: "0.5rem" }} variant="contained">
              <LogIn size={14}/>
              Registrar
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;
