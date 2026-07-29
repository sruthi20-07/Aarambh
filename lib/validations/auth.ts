import { z } from "zod";

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, { message: "College email address is required" })
    .email({ message: "Please enter a valid email address" }),
  password: z
    .string()
    .min(1, { message: "Password is required" }),
});

export type LoginInput = z.infer<typeof loginSchema>;

export const signupSchema = z.object({
  fullName: z
    .string()
    .min(2, { message: "Full name must be at least 2 characters" })
    .max(100, { message: "Full name must not exceed 100 characters" }),
  email: z
    .string()
    .min(1, { message: "College email is required" })
    .email({ message: "Please enter a valid email address" }),
  password: z
    .string()
    .min(6, { message: "Password must be at least 6 characters long" })
    .regex(/[A-Z]/, { message: "Password must contain at least one uppercase letter" })
    .regex(/[a-z]/, { message: "Password must contain at least one lowercase letter" })
    .regex(/[0-9]/, { message: "Password must contain at least one number" }),
  rollNumber: z
    .string()
    .min(3, { message: "Please enter a valid SVECW roll number (e.g. 22B91A0501)" })
    .max(20, { message: "Roll number must not exceed 20 characters" }),
  branchId: z
    .string()
    .min(1, { message: "Please select your engineering department" }),
  year: z
    .number({ message: "Year of study is required" })
    .min(1, { message: "Year must be between 1 and 4" })
    .max(4, { message: "Year must be between 1 and 4" }),
});

export type SignupInput = z.infer<typeof signupSchema>;
