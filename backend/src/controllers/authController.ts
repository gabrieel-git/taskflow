
import { Request, Response } from "express";
import { User } from "../models/User";
import {
  registerUser,
  loginUser,
} from "../services/authService";

export async function register(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const result = await registerUser(req.body);

    res.status(201).json({
      status: "success",
      message: "Usuário cadastrado com sucesso.",
      data: result,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Erro ao cadastrar usuário.";

    const statusCode = message.includes("já está cadastrado")
      ? 409
      : 500;

    res.status(statusCode).json({
      status: "error",
      message,
    });
  }
}

export async function login(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const result = await loginUser(req.body);

    res.status(200).json({
      status: "success",
      message: "Login realizado com sucesso.",
      data: result,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Erro ao realizar login.";

    const statusCode = message.includes("incorretos") ? 401 : 500;

    res.status(statusCode).json({
      status: "error",
      message,
    });
  }
}

export async function getMe(
  _req: Request,
  res: Response
): Promise<void> {
  try {
    const user = await User.findById(res.locals.userId);

    if (!user) {
      res.status(404).json({
        status: "error",
        message: "Usuário não encontrado.",
      });
      return;
    }

    res.status(200).json({
      status: "success",
      data: {
        id: user.id,
        name: user.name,
        email: user.email,
        avatar: user.avatar,
      },
    });
  } catch {
    res.status(500).json({
      status: "error",
      message: "Erro ao buscar usuário.",
    });
  }
}
