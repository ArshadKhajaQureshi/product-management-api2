export const calculateTotalPrice = (product) => {
  if (
    !product ||
    typeof product.price !== "number" ||
    typeof product.stock !== "number"
  ) {
    return 0;
  }
  return product.price * product.stock;
};

export const calculateTotalPriceForQuantity = (product, quantity) => {
  if (
    !product ||
    typeof product.price !== "number" ||
    typeof quantity !== "number"
  ) {
    return 0;
  }
  return product.price * quantity;
};
