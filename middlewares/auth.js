import userModel from "../models/User.js";
import { decodeJwt } from "../utils/secure.js";

export const auth = async (req, res, next) => {
  try {
    const token = req.headers.authorization.split(" ")[1];

    if (!token || !req.headers.authorization.startsWith("Bearer "))
      return res.status(400).json({
        message: "Unauthorized",
      });

    const decodeData = decodeJwt(token);

    const exist = await userModel.findOne({
      username: decodeData.username,
      password: decodeData.password,
    });
    if (!exist)
      return res.status(400).json({
        message: "Unauthorized",
      });

    req.user = exist;
    next();
  } catch (error) {
    return res.status(200).json({
      error: "Failed to Authorize or Token Required",
    });
  }
};
