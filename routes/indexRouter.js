const { Router } = require("express");
const pepperController = require("../controllers/pepperController");
const categoryController= require("../controllers/categoryController");

const indexRouter = Router();

indexRouter.get("/", pepperController.getDashboard);

indexRouter.get("/new", pepperController.getNewPepper);
indexRouter.post("/new", pepperController.createPepper);

indexRouter.get("/categories", categoryController.getCategories);

indexRouter.get("/categories/new", categoryController.getNewCategory);
indexRouter.post("/categories/new", categoryController.createCategory);

indexRouter.get("/categories/:id/update", categoryController.getUpdateCategory);
indexRouter.post("/categories/:id/update", categoryController.updateCategory);

indexRouter.post("/categories/:id/delete", categoryController.deleteCategory);

indexRouter.get("/:id/update", pepperController.getUpdatePepper);
indexRouter.post("/:id/update", pepperController.updatePepper);

indexRouter.post("/:id/delete", pepperController.deletePepper);

module.exports = { indexRouter };