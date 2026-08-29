const db = require("../db/queries");

async function getCategories(req, res) {
  const categories = await db.getAllCategories();

  res.render("categories", { categories });
}

function getNewCategory(req, res) {
  res.render("newCategory");
}

async function createCategory(req, res) {
  const { name } = req.body;

  await db.insertCategory(name);

  res.redirect("/categories");
}

async function getUpdateCategory(req, res) {
  const { id } = req.params;

  const category = await db.getCategoryById(id);

  res.render("updateCategory", { category });
}

async function updateCategory(req, res) {
  const { id } = req.params;
  const { name } = req.body;

  await db.updateCategory(id, name);

  res.redirect("/categories");
}

async function deleteCategory(req, res) {
  const { id } = req.params;

  await db.deleteCategory(id);

  res.redirect("/categories");
}

module.exports = {
  getCategories,
  getNewCategory,
  createCategory,
  getUpdateCategory,
  updateCategory,
  deleteCategory,
};