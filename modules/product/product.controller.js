const productService = require("./product.service");

exports.createProduct = async (req, res, next) => {
    try {
        const product = await productService.createProduct(req.body, req.user);
        res.status(201).json({ success: true, data: product });
    } catch (err) {
        next(err);
    }
};

exports.getProducts = async (req, res, next) => {
    try {
        const products = await productService.getProducts(req.query);
        res.json({ success: true, data: products });
    } catch (err) {
        next(err);
    }
};

exports.updateProduct = async (req, res, next) => {
    try {
        const product = await productService.updateProduct(
            req.params.id,
            req.body,
            req.user
        );
        res.json({ success: true, data: product });
    } catch (err) {
        next(err);
    }
};

exports.deleteProduct = async (req, res, next) => {
    try {
        await productService.deleteProduct(req.params.id, req.user);
        res.json({ success: true });
    } catch (err) {
        next(err);
    }
};