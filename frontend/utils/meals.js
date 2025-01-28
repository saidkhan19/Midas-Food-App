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
