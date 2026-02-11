import userModel from "../models/User.js";
import { comparePassword, encodeJwt, hashPassword } from "../utils/secure.js";

export const Register = async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password)
      return res.status(400).json({
        message: "Required All fields",
      });

    const exist = await userModel.findOne({ username });
    if (exist)
      return res.status(400).json({
        message: "User already registered",
      });

    const newUser = {
      username,
      password: await hashPassword(password),
    };
    await userModel.create(newUser);

    res.status(201).json({
      message: "Successfully Registered",
    });
  } catch (error) {
    res.status(500).json({
      error: "Internal Server Error",
      info: error.message,
    });
  }
};

export const Login = async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password)
      return res.status(400).json({
        message: "Required All fields",
      });

    const exist = await userModel.findOne({ username });
    if (!exist)
      return res.status(400).json({
        message: "User does not exist",
      });

    const verify = comparePassword(password, exist.password);
    if (!verify)
      return res.status(400).json({
        message: "Incorrect Password",
      });

    const token = encodeJwt({ username, password: exist.password });

    res.status(200).json({
      message: "Successfully LoggedIn",
      token,
      username,
    });
  } catch (error) {
    res.status(500).json({
      error: "Internal Server Error",
      info: error.message,
    });
  }
};
