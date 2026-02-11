import recipeModel from "../models/Recipe.js";

export const getAllRecipes = async (req, res) => {
  try {
    const recipes = await recipeModel.find();

    res.status(200).json({
      recipes: recipes.length === 0 ? [] : recipes,
    });
  } catch (error) {
    res.status(500).json({
      error: "Internal Server Error",
      info: error.message,
    });
  }
};

export const getAllRecipesByUser = async (req, res) => {
  try {
    const recipes = await recipeModel.find({ ownerId: req.user._id });

    res.status(200).json({
      recipes: recipes.length === 0 ? [] : recipes,
    });
  } catch (error) {
    res.status(500).json({
      error: "Internal Server Error",
      info: error.message,
    });
  }
};

export const createRecipe = async (req, res) => {
  try {
    const { title, description, instructions, image = null } = req.body;
    const { _id } = req.user;

    if (!title || !description || !instructions)
      res.status(400).json({
        message: "Requied all fields",
      });

    await recipeModel.insertOne({
      title,
      description,
      instructions,
      image,
      ownerId: _id,
    });

    res.status(200).json({
      message: "Recipe added succesfully",
    });
  } catch (error) {
    res.status(500).json({
      error: "Internal Server Error",
      info: error.message,
    });
  }
};

export const updateRecipe = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, instructions, image = null } = req.body;

    await recipeModel.updateOne(
      { _id: id },
      {
        title,
        description,
        instructions,
        image,
      },
    );

    res.status(200).json({
      message: "Recipe updated succesfully",
    });
  } catch (error) {
    res.status(500).json({
      error: "Internal Server Error",
      info: error.message,
    });
  }
};

export const deleteRecipe = async (req, res) => {
  try {
    const { id } = req.params;

    await recipeModel.deleteOne({
      _id: id,
    });

    res.status(200).json({
      message: "Recipe deleted succesfully",
    });
  } catch (error) {
    res.status(500).json({
      error: "Internal Server Error",
      info: error.message,
    });
  }
};
