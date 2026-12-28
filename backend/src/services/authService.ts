
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User } from "../models/User";
import { LoginInput, RegisterInput } from "../validators/authValidator";

const SALT_ROUNDS = 12;

function generateToken(userId: string): string {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error("JWT_SECRET não definida.");
  }

  return jwt.sign({ userId }, secret, {
    expiresIn: "1d",
  });
}

export async function registerUser(data: RegisterInput) {
  const existingUser = await User.findOne({ email: data.email });

  if (existingUser) {
    throw new Error("Este e-mail já está cadastrado.");
  }

  const hashedPassword = await bcrypt.hash(
    data.password,
    SALT_ROUNDS
  );

  const user = await User.create({
    name: data.name,
    email: data.email,
    password: hashedPassword,
  });

  const token = generateToken(user.id);

  return {
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      avatar: user.avatar,
    },
    token,
  };
}

export async function loginUser(data: LoginInput) {
  const user = await User.findOne({ email: data.email }).select("+password");

  if (!user) {
    throw new Error("E-mail ou senha incorretos.");
  }

  const passwordMatch = await bcrypt.compare(
    data.password,
    user.password
  );

  if (!passwordMatch) {
    throw new Error("E-mail ou senha incorretos.");
  }

  const token = generateToken(user.id);

  return {
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      avatar: user.avatar,
    },
    token,
  };
}
