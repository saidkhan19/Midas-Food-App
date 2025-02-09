import { useState } from "react";
import { useDispatch } from "react-redux";

import styles from "./Meal.module.scss";
import { cartActions } from "../../../store/cart";
import { formatCurrency, formatToGrams } from "../../../../utils/format";
import Chip from "../../UI/Chip/Chip";
import AddToCartButton from "../../UI/AddToCartButton/AddToCartButton";
import QuantitySelector from "../../UI/QuantitySelector/QuantitySelector";

const MealTypeItem = ({ mealType }) => {
  const [quantity, setQuantity] = useState(1);
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(cartActions.addItem({ id: mealType.id, quantity }));
  };

  return (
    <li className={styles.mealType}>
      <span className={styles.mealTypeDescription}>
        <span className={styles.mealTypeDescriptionText}>
          {mealType.description}
        </span>
        <Chip text={formatToGrams(mealType.weight)} />
      </span>
      <QuantitySelector value={quantity} setValue={setQuantity} />
      <span className={styles.mealTypePrice}>
        {formatCurrency(mealType.final_price * quantity)}
      </span>
      <AddToCartButton onClick={handleAddToCart} />
    </li>
  );
};

export default MealTypeItem;
