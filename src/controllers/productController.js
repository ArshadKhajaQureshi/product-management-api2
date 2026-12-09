import { productStore } from "../models/product.js";

const createEnvelope = (success, data = null, error = null) => ({
  success,
  data,
  error,
});

export const productController = {
  async getAll(req, res, next) {
    try {
      const filters = {
        category: req.query.category,
        status: req.query.status,
        minPrice: req.query.minPrice ? Number(req.query.minPrice) : undefined,
        maxPrice: req.query.maxPrice ? Number(req.query.maxPrice) : undefined,
        inStock:
          req.query.inStock !== undefined
            ? req.query.inStock === "true"
            : undefined,
        search: req.query.search,
      };

      const products = productStore.findAll(filters);
      res.json(createEnvelope(true, products));
    } catch (err) {
      next(err);
    }
  },

  async getById(req, res, next) {
    try {
      const product = productStore.findById(req.params.id);
      if (!product) {
        return res
          .status(404)
          .json(createEnvelope(false, null, "Product not found"));
      }
      res.json(createEnvelope(true, product));
    } catch (err) {
      next(err);
    }
  },

  async create(req, res, next) {
    try {
      const product = productStore.create(req.body);
      res.status(201).json(createEnvelope(true, product));
    } catch (err) {
      if (
        err.message.includes("SKU already exists") ||
        err.message.includes("required") ||
        err.message.includes("must be")
      ) {
        return res.status(400).json(createEnvelope(false, null, err.message));
      }
      next(err);
    }
  },

  async update(req, res, next) {
    try {
      const product = productStore.update(req.params.id, req.body);
      if (!product) {
        return res
          .status(404)
          .json(createEnvelope(false, null, "Product not found"));
      }
      res.json(createEnvelope(true, product));
    } catch (err) {
      if (
        err.message.includes("SKU already exists") ||
        err.message.includes("must be")
      ) {
        return res.status(400).json(createEnvelope(false, null, err.message));
      }
      next(err);
    }
  },

  async delete(req, res, next) {
    try {
      const deleted = productStore.delete(req.params.id);
      if (!deleted) {
        return res
          .status(404)
          .json(createEnvelope(false, null, "Product not found"));
      }
      res.json(
        createEnvelope(true, { message: "Product deleted successfully" }),
      );
    } catch (err) {
      next(err);
    }
  },
};
