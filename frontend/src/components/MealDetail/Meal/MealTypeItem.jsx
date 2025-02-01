import { useState } from "react";

import styles from "./Meal.module.scss";
import { formatCurrency, formatToGrams } from "../../../../utils/format";
import Chip from "../../UI/Chip/Chip";
import AddToCartButton from "../../features/AddToCartButton/AddToCartButton";
import QuantitySelector from "../../UI/QuantitySelector/QuantitySelector";

const MealTypeItem = ({ mealType }) => {
  const [quantity, setQuantity] = useState(1);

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
      <AddToCartButton />
    </li>
  );
};

export default MealTypeItem;
