import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import userRoute from "./routes/userRoute.js";
import recipeRoute from "./routes/recipeRoute.js";
dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth/user", userRoute);
app.use("/api/recipe", recipeRoute);

app.get("/", (req, res) => {
  res.send("Welcome to recipe sharing backend");
});

const PORT = process.env.PORT;
app.listen(PORT, () => {
  connectDB();
  console.log(`Conntected to Port ${PORT}`);
});
