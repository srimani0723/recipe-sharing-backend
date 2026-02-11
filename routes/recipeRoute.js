import express from "express";
import {
  createRecipe,
  deleteRecipe,
  getAllRecipes,
  getAllRecipesByUser,
  updateRecipe,
} from "../controllers/recipeController.js";
import { auth } from "../middlewares/auth.js";

const router = express.Router();

router.get("/", getAllRecipes);
router.get("/owner", auth, getAllRecipesByUser);
router.post("/", auth, createRecipe);
router.put("/:id", auth, updateRecipe);
router.delete("/:id", auth, deleteRecipe);

export default router;
