import { Link } from "react-router";

import styles from "./ProductCard.module.scss";
import SaleIcon from "../../assets/icons/sale.svg?react";

import { formatCurrency, formatToGrams } from "../../../utils/format";
import Chip from "../UI/Chip/Chip";
import AddToCartButton from "../features/AddToCartButton/AddToCartButton";

const getLowestPrice = (meals) =>
  meals.reduce(
    (price, curr) => (price < curr.final_price ? price : curr.final_price),
    meals[0].final_price
  );

const getHighestPrice = (meals) =>
  meals.reduce(
    (price, curr) => (price > curr.final_price ? price : curr.final_price),
    meals[0].final_price
  );

const ProductCard = ({ meal }) => {
  const weight = meal.meal_types[0].weight;
  const multiple = meal.meal_types.length > 1;
  const discountedMeal = meal.meal_types.find((meal) => meal.discount);

  return (
    <Link to="123" className={styles.productCard}>
      {discountedMeal && (
        <div className={styles.promotionsLabel}>
          <SaleIcon />
        </div>
      )}
      <img src={meal.image} alt={meal.name} />
      <p className={styles.productTitle}>{meal.name}</p>
      <Chip text={formatToGrams(weight)} />
      <p className={styles.productDescription}>{meal.description}</p>
      {multiple ? (
        <div className={styles.productCardFooterType1}>
          <span>
            <span className={styles.productPriceSecondary}>
              {formatCurrency(getLowestPrice(meal.meal_types))} -
            </span>
            <br />
            <span className={styles.productPrice}>
              {formatCurrency(getHighestPrice(meal.meal_types))}
            </span>
          </span>
          <button className={styles.productCardButton}>
            {meal.meal_types.length} вида
          </button>
        </div>
      ) : (
        <div className={styles.productCardFooterType2}>
          <span className={styles.productPrice}>
            {formatCurrency(meal.meal_types[0].final_price)}
          </span>
          <AddToCartButton />
        </div>
      )}
    </Link>
  );
};

export default ProductCard;
