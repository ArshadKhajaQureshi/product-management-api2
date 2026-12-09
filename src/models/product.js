import { randomUUID } from "crypto";

const VALID_CATEGORIES = ["electronics", "clothing", "food", "books", "other"];
const VALID_STATUSES = ["active", "inactive", "discontinued"];

class ProductStore {
  constructor() {
    this.products = new Map();
  }

  validateProduct(data, isUpdate = false) {
    const errors = [];

    if (!isUpdate) {
      if (!data.name || typeof data.name !== "string") {
        errors.push("name is required and must be a string");
      }
      if (!data.sku || typeof data.sku !== "string") {
        errors.push("sku is required and must be a string");
      }
      if (
        data.price === undefined ||
        typeof data.price !== "number" ||
        data.price <= 0
      ) {
        errors.push("price is required and must be a positive number");
      }
      if (
        data.stock === undefined ||
        !Number.isInteger(data.stock) ||
        data.stock < 0
      ) {
        errors.push("stock is required and must be a non-negative integer");
      }
    } else {
      if (
        data.name !== undefined &&
        (typeof data.name !== "string" || !data.name)
      ) {
        errors.push("name must be a non-empty string");
      }
      if (
        data.sku !== undefined &&
        (typeof data.sku !== "string" || !data.sku)
      ) {
        errors.push("sku must be a non-empty string");
      }
      if (
        data.price !== undefined &&
        (typeof data.price !== "number" || data.price <= 0)
      ) {
        errors.push("price must be a positive number");
      }
      if (
        data.stock !== undefined &&
        (!Number.isInteger(data.stock) || data.stock < 0)
      ) {
        errors.push("stock must be a non-negative integer");
      }
    }

    if (
      data.category !== undefined &&
      !VALID_CATEGORIES.includes(data.category)
    ) {
      errors.push(`category must be one of: ${VALID_CATEGORIES.join(", ")}`);
    }

    if (data.status !== undefined && !VALID_STATUSES.includes(data.status)) {
      errors.push(`status must be one of: ${VALID_STATUSES.join(", ")}`);
    }

    if (
      data.description !== undefined &&
      typeof data.description !== "string"
    ) {
      errors.push("description must be a string");
    }

    if (data.price !== undefined) {
      const decimals = (data.price.toString().split(".")[1] || "").length;
      if (decimals > 2) {
        errors.push("price must have at most 2 decimal places");
      }
    }

    return errors;
  }

  checkSkuUnique(sku, excludeId = null) {
    for (const [id, product] of this.products) {
      if (product.sku === sku && id !== excludeId && !product.archivedAt) {
        return false;
      }
    }
    return true;
  }

  isActive(product) {
    return product && !product.archivedAt;
  }

  findAll(filters = {}) {
    let results = Array.from(this.products.values()).filter(this.isActive);

    if (filters.category) {
      results = results.filter((p) => p.category === filters.category);
    }
    if (filters.status) {
      results = results.filter((p) => p.status === filters.status);
    }
    if (filters.minPrice !== undefined) {
      results = results.filter((p) => p.price >= filters.minPrice);
    }
    if (filters.maxPrice !== undefined) {
      results = results.filter((p) => p.price <= filters.maxPrice);
    }
    if (filters.inStock !== undefined) {
      results = results.filter((p) =>
        filters.inStock ? p.stock > 0 : p.stock === 0,
      );
    }
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      results = results.filter(
        (p) =>
          p.name.toLowerCase().includes(searchLower) ||
          p.sku.toLowerCase().includes(searchLower) ||
          (p.description && p.description.toLowerCase().includes(searchLower)),
      );
    }

    return results.sort(
      (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
    );
  }

  findById(id) {
    const product = this.products.get(id);
    return this.isActive(product) ? product : null;
  }

  findBySku(sku) {
    for (const product of this.products.values()) {
      if (product.sku === sku && this.isActive(product)) {
        return product;
      }
    }
    return null;
  }

  create(data) {
    const errors = this.validateProduct(data);
    if (errors.length > 0) {
      throw new Error(errors.join("; "));
    }

    if (!this.checkSkuUnique(data.sku)) {
      throw new Error("SKU already exists");
    }

    const now = new Date();
    const product = {
      id: randomUUID(),
      name: data.name,
      sku: data.sku,
      description: data.description || "",
      category: data.category,
      price: Number(data.price.toFixed(2)),
      stock: data.stock,
      status: data.status || "active",
      createdAt: now,
      archivedAt: null,
    };

    this.products.set(product.id, product);
    return product;
  }

  update(id, patch) {
    const product = this.products.get(id);
    if (!this.isActive(product)) {
      return null;
    }

    const errors = this.validateProduct(patch, true);
    if (errors.length > 0) {
      throw new Error(errors.join("; "));
    }

    if (patch.sku !== undefined && !this.checkSkuUnique(patch.sku, id)) {
      throw new Error("SKU already exists");
    }

    const updated = { ...product };
    Object.keys(patch).forEach((key) => {
      if (patch[key] !== undefined) {
        if (key === "price") {
          updated[key] = Number(patch[key].toFixed(2));
        } else {
          updated[key] = patch[key];
        }
      }
    });

    this.products.set(id, updated);
    return updated;
  }

  delete(id) {
    const product = this.products.get(id);
    if (!this.isActive(product)) {
      return false;
    }
    product.archivedAt = new Date();
    return true;
  }

  restore(id) {
    const product = this.products.get(id);
    if (!product || !product.archivedAt) {
      return null;
    }
    product.archivedAt = null;
    return product;
  }
}

export const productStore = new ProductStore();
