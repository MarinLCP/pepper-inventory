const pool = require("./pool");

async function getAllPeppers() {
  const { rows } = await pool.query(`
    SELECT peppers.id, peppers.name, peppers.inventory, categories.name AS category
    FROM peppers
    JOIN categories ON peppers.category_id = categories.id
    ORDER BY peppers.id;
  `);

  return rows;
}

async function getPepperById(id) {
  const { rows } = await pool.query(
    "SELECT * FROM peppers WHERE id = $1",
    [id]
  );

  return rows[0];
}

async function insertPepper(name, inventory, categoryId) {
  await pool.query(
    "INSERT INTO peppers (name, inventory, category_id) VALUES ($1, $2, $3)",
    [name, inventory, categoryId]
  );
}

async function updatePepper(id, name, inventory, categoryId) {
  await pool.query(
    `UPDATE peppers
     SET name = $1, inventory = $2, category_id = $3
     WHERE id = $4`,
    [name, inventory, categoryId, id]
  );
}

async function deletePepper(id) {
  await pool.query(
    "DELETE FROM peppers WHERE id = $1",
    [id]
  );
}

async function getAllCategories() {
  const { rows } = await pool.query(
    "SELECT * FROM categories ORDER BY id"
  );

  return rows;
}

async function getCategoryById(id) {
  const { rows } = await pool.query(
    "SELECT * FROM categories WHERE id = $1",
    [id]
  );

  return rows[0];
}

async function insertCategory(name) {
  await pool.query(
    "INSERT INTO categories (name) VALUES ($1)",
    [name]
  );
}

async function updateCategory(id, name) {
  await pool.query(
    "UPDATE categories SET name = $1 WHERE id = $2",
    [name, id]
  );
}

async function deleteCategory(id) {
  await pool.query(
    "DELETE FROM categories WHERE id = $1",
    [id]
  );
}

module.exports = {
  getAllPeppers,
  getPepperById,
  insertPepper,
  updatePepper,
  deletePepper,
  deleteCategory,
  updateCategory,
  insertCategory,
  getCategoryById,
  getAllCategories,
};