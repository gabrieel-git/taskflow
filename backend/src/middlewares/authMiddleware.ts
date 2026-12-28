
import { Request, Response, NextFunction } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";

export function authenticate(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      res.status(401).json({
        status: "error",
        message: "Token de autenticação não informado.",
      });
      return;
    }

    const token = authHeader.split(" ")[1];
    const secret = process.env.JWT_SECRET;

    if (!secret) {
      throw new Error("JWT_SECRET não definida.");
    }

    const decoded = jwt.verify(token, secret) as JwtPayload;

    if (typeof decoded.userId !== "string") {
      res.status(401).json({
        status: "error",
        message: "Token inválido.",
      });
      return;
    }

    res.locals.userId = decoded.userId;

    next();
  } catch {
    res.status(401).json({
      status: "error",
      message: "Token inválido ou expirado.",
    });
  }
}
