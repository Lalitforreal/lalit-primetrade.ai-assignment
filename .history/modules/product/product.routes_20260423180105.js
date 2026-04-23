const express = require("express");
const router = express.Router();

const {
    createProduct,
    getProducts,
    updateProduct,
    deleteProduct
} = require("./product.controller");

const { authenticate, authorize } = require("../../middleware/authMiddleware");

// Public
router.get("/", getProducts);

// Protected
router.post("/", authenticate, authorize("admin"), createProduct);
router.put("/:id", authenticate, updateProduct);
router.delete("/:id", authenticate, deleteProduct);

module.exports = router;