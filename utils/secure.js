import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

// jwt section
export const decodeJwt = (token) => {
  return jwt.decode(token);
};
export const verifyJwt = (token) => {
  return jwt.verify(token, process.env.JWT_SECRET);
};
export const encodeJwt = (payload) => {
  return jwt.sign(payload, process.env.JWT_SECRET);
};

// password bcrypt
export const hashPassword = (password) => {
  return bcrypt.hash(password, 10);
};
export const comparePassword = (password, hashed) => {
  return bcrypt.compare(password, hashed);
};
