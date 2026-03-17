import { z } from "zod";

export const registrationSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(1, "Вкажіть повне імʼя"),
  email: z
    .string()
    .trim()
    .min(1, "Вкажіть email")
    .email("Некоректний email"),
  phone: z
    .string()
    .trim()
    .min(1, "Вкажіть телефон"),
});

export type RegistrationFormState = z.infer<typeof registrationSchema>;

