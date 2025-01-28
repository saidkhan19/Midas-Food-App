import {
  getLowestPriceMealType,
  getHighestPriceMealType,
} from "../../../../utils/meals";

export const options = [
  { value: "ascending", label: "По возрастанию цены" },
  { value: "descending", label: "По убыванию цены" },
];

export const sortMeals = (meals, type) => {
  let sortFn = (a, b) =>
    getLowestPriceMealType(a.meal_types) - getLowestPriceMealType(b.meal_types);

  if (type === "descending") {
    sortFn = (a, b) =>
      getHighestPriceMealType(b.meal_types) -
      getHighestPriceMealType(a.meal_types);
  }

  return meals.toSorted(sortFn);
};
