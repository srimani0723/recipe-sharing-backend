import express from "express";

import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(cors());

app.get("/", (req, res) => {
  res.send("Welcome to recipe sharing backend");
});

const PORT = process.env.PORT;
app.listen(PORT, () => {
  console.log(`Conntected to Port ${PORT}`);
});
