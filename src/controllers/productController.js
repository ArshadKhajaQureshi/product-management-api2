import { productStore } from "../models/product.js";
import { catchAsync } from "../middleware/catchAsync.js";

const createEnvelope = (success, data = null, error = null) => ({
  success,
  data,
  error,
});

export const productController = {
  getAll: catchAsync(async (req, res) => {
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
  }),

  getById: catchAsync(async (req, res) => {
    const product = productStore.findById(req.params.id);
    if (!product) {
      return res
        .status(404)
        .json(createEnvelope(false, null, "Product not found"));
    }
    res.json(createEnvelope(true, product));
  }),

  create: catchAsync(async (req, res) => {
    const product = productStore.create(req.body);
    res.status(201).json(createEnvelope(true, product));
  }),

  update: catchAsync(async (req, res) => {
    const product = productStore.update(req.params.id, req.body);
    if (!product) {
      return res
        .status(404)
        .json(createEnvelope(false, null, "Product not found"));
    }
    res.json(createEnvelope(true, product));
  }),

  delete: catchAsync(async (req, res) => {
    const deleted = productStore.delete(req.params.id);
    if (!deleted) {
      return res
        .status(404)
        .json(createEnvelope(false, null, "Product not found"));
    }
    res.json(createEnvelope(true, { message: "Product deleted successfully" }));
  }),

  restore: catchAsync(async (req, res) => {
    const product = productStore.restore(req.params.id);
    if (!product) {
      return res
        .status(404)
        .json(createEnvelope(false, null, "Product not found"));
    }
    res.json(createEnvelope(true, product));
  }),
};
