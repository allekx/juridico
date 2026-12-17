import { z } from "zod";
import type { UserRole } from "@prisma/client";

const provisionableRoles = [
  "ADMIN",
  "LAWYER",
  "ASSISTANT",
  "FINANCIAL",
  "CLIENT",
] as const satisfies readonly UserRole[];

const passwordFields = {
  password: z
    .string()
    .min(8, "Senha deve ter no mínimo 8 caracteres")
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
      "Senha deve conter maiúscula, minúscula e número"
    ),
  confirmPassword: z.string().min(1, "Confirme a senha"),
};

export const createOfficeUserSchema = z
  .object({
    name: z
      .string()
      .min(2, "Nome deve ter ao menos 2 caracteres")
      .max(255, "Nome muito longo"),
    email: z
      .string()
      .min(1, "E-mail é obrigatório")
      .email("E-mail inválido")
      .transform((v) => v.trim().toLowerCase()),
    role: z.enum(provisionableRoles, {
      errorMap: () => ({ message: "Selecione um perfil válido" }),
    }),
    ...passwordFields,
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "As senhas não coincidem",
    path: ["confirmPassword"],
  });

export type CreateOfficeUserInput = z.infer<typeof createOfficeUserSchema>;

export const resetOfficeUserPasswordSchema = z
  .object({
    userId: z.string().uuid("Usuário inválido"),
    ...passwordFields,
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "As senhas não coincidem",
    path: ["confirmPassword"],
  });