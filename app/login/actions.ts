"use server";

import z from "zod";
import { createSession } from "../lib/session";
import { redirect } from "next/navigation";

const testUser = {
  id: 3,
  email: "contact@caio.io",
  password: "12345",
};

const loginSchema = z.object({
  email: z.email({ message: "Invalid email address" }).trim(),
  password: z.string().min(4, {
    message: "Password must be at least 5 characters long",
  }),
});

export async function login(prevState: any, formData: FormData) {
  const result = loginSchema.safeParse(Object.fromEntries(formData));

  if (!result.success) {
    return {
      error: z.treeifyError(result.error),
    };
  }

  const { email, password } = result.data;

  if (email !== testUser.email || password !== testUser.password) {
    return {
      error: "Incorrect user email or password",
    };
  }

  await createSession(testUser.id + "");
  
  redirect("/")
}

export async function logout() {}
