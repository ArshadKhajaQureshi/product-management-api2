import { productStore } from "../models/product.js";

/**
 * Calculate the total stock across all active products in the catalogue.
 * Iterates through all non-archived products and sums their stock quantities.
 * @returns {number} The total stock count across all products
 */
export const calculateTotalStock = () => {
  const allProducts = productStore.findAll();
  let totalStock = 0;

  for (const product of allProducts) {
    totalStock += product.stock;
  }

  return totalStock;
};

/**
 * Calculate the total stock for products within a specific category.
 * Filters products by category and sums their stock quantities.
 * @param {string} category - The product category to filter by
 * @returns {number} The total stock count for the specified category
 */
export const calculateTotalStockByCategory = (category) => {
  const categoryProducts = productStore.findAll({ category });
  let totalStock = 0;

  for (const product of categoryProducts) {
    totalStock += product.stock;
  }

  return totalStock;
};

/**
 * Calculate the total stock grouped by category.
 * Returns an object mapping each category to its total stock count.
 * @returns {Record<string, number>} Object with categories as keys and total stock as values
 */
export const calculateTotalStockByAllCategories = () => {
  const allProducts = productStore.findAll();
  const stockByCategory = {};

  for (const product of allProducts) {
    if (!stockByCategory[product.category]) {
      stockByCategory[product.category] = 0;
    }
    stockByCategory[product.category] += product.stock;
  }

  return stockByCategory;
};
