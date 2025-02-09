import { Link } from "react-router";
import { useDispatch } from "react-redux";

import styles from "./ProductCard.module.scss";
import SaleIcon from "../../assets/icons/sale.svg?react";

import { cartActions } from "../../store/cart";
import { formatCurrency, formatToGrams } from "../../../utils/format";
import Chip from "../UI/Chip/Chip";
import AddToCartButton from "../UI/AddToCartButton/AddToCartButton";
import {
  getLowestPriceMealType,
  getHighestPriceMealType,
} from "../../../utils/meals";

const ProductCard = ({ meal }) => {
  const dispatch = useDispatch();

  const weight = meal.meal_types[0].weight;
  const multiple = meal.meal_types.length > 1;
  const discountedMeal = meal.meal_types.find((meal) => meal.discount);

  const handleAddItem = (e) => {
    e.preventDefault();
    dispatch(cartActions.addItem({ id: meal.meal_types[0].id, quantity: 1 }));
  };

  return (
    <Link to={`/${meal.menu}/${meal.id}`} className={styles.productCard}>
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
              {formatCurrency(getLowestPriceMealType(meal.meal_types))} -
            </span>
            <br />
            <span className={styles.productPrice}>
              {formatCurrency(getHighestPriceMealType(meal.meal_types))}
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
          <AddToCartButton onClick={handleAddItem} />
        </div>
      )}
    </Link>
  );
};

export default ProductCard;
