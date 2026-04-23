const Product = require("../../models/product-model");

exports.createProduct = async (data, user) => {
    if (data.price < 0) {
  throw new Error("Price must be positive");
}

if (data.stock < 0) {
  throw new Error("Stock cannot be negative");
}
    return await Product.create({
        ...data,
        createdBy: user.id
    });
};

exports.getProducts = async (query) => {
    const page = parseInt(query.page) || 1;
    const limit = parseInt(query.limit) || 10;
    const skip = (page - 1) * limit;

    return await Product.find({
        name: { $regex: query.search || "", $options: "i" }
    })
        .skip(skip)
        .limit(limit);
};

exports.updateProduct = async (id, data, user) => {
    const product = await Product.findById(id);
    if (!product) throw new Error("Not found");

    if (user.role !== "admin" && product.createdBy.toString() !== user.id) {
        throw new Error("Unauthorized");
    }

    return await Product.findByIdAndUpdate(id, data, { new: true });
};

exports.deleteProduct = async (id, user) => {
    const product = await Product.findById(id);
    if (!product) {
  throw new Error("Product not found");
}

    if (user.role !== "admin" && product.createdBy.toString() !== user.id) {
        throw new Error("Unauthorized");
    }

    await product.deleteOne();
};