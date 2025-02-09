export const getLowestPriceMealType = (meals) =>
  meals.reduce(
    (price, curr) => (price < curr.final_price ? price : curr.final_price),
    meals[0].final_price
  );

export const getHighestPriceMealType = (meals) =>
  meals.reduce(
    (price, curr) => (price > curr.final_price ? price : curr.final_price),
    meals[0].final_price
  );

export const getCartTotal = (cartItems, promocode) => {
  let total = cartItems.reduce(
    (sum, item) => sum + item.details.final_price * item.quantity,
    0
  );

  if (promocode.status === "succeeded" && promocode.discount)
    total *= 1 - promocode.discount / 100;

  return total;
};
