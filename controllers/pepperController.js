const db = require("../db/queries");

async function getDashboard(req, res) {
  const peppers = await db.getAllPeppers();

  res.render("dashboard", { peppers });
}

function getNewPepper(req, res) {
  res.render("new");
}

async function createPepper(req, res) {
  const { name, inventory, category_id } = req.body;

  await db.insertPepper(name, inventory, category_id);

  res.redirect("/");
}

async function getUpdatePepper(req, res) {
  const { id } = req.params;

  const pepper = await db.getPepperById(id);

  res.render("update", { pepper });
}

async function updatePepper(req, res) {
  const { id } = req.params;
  const { name, inventory, category_id } = req.body;

  await db.updatePepper(id, name, inventory, category_id);

  res.redirect("/");
}

async function deletePepper(req, res) {
  const { id } = req.params;

  await db.deletePepper(id);

  res.redirect("/");
}

module.exports = {
  getDashboard,
  getNewPepper,
  createPepper,
  getUpdatePepper,
  updatePepper,
  deletePepper,
};