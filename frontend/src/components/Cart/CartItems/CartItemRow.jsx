import CrossIcon from "../../../assets/icons/cross.svg?react";
import styles from "./CartItems.module.scss";
import { formatCurrency, formatToGrams } from "../../../../utils/format";
import Chip from "../../UI/Chip/Chip";
import QuantitySelector from "../../UI/QuantitySelector/QuantitySelector";

const CartItemRow = ({
  item,
  meal,
  onChangeQuantity,
  onIncrement,
  onDecrement,
  onDelete,
}) => {
  const meal_type = item.details;

  return (
    <tr className={styles.productRow}>
      <td>
        <img
          src={meal.image}
          alt={meal.name}
          className={styles.productRowImage}
        />
      </td>
      <td>
        <p className={styles.cartItemInformation}>
          <span className={styles.cartItemName}>{meal.name}</span>
          {meal.meal_types.length > 1 && (
            <span className={styles.cartItemDescription}>
              {meal_type.description}
            </span>
          )}
          <Chip text={formatToGrams(meal_type.weight)} />
        </p>
      </td>
      <td>
        <p className={styles.productPrice}>
          <span className={styles.entryLabelPhone}>Цена:</span>
          {formatCurrency(meal_type.final_price)}
        </p>
      </td>
      <td>
        <QuantitySelector
          value={item.quantity}
          setValue={(qty) => onChangeQuantity(item.id, qty)}
          onIncrement={() => onIncrement(item.id)}
          onDecrement={() => onDecrement(item.id)}
        />
      </td>
      <td>
        <p className={styles.productPrice}>
          <span className={styles.entryLabelPhone}>Сумма:</span>
          {formatCurrency(meal_type.final_price * item.quantity)}
        </p>
      </td>
      <td>
        <button
          title="Удалить из корзины"
          className={styles.cartItemRemoveBtn}
          onClick={() => onDelete(item.id)}
        >
          <CrossIcon />
          <span className="sr-only">Удалить из корзины</span>
        </button>
      </td>
    </tr>
  );
};

export default CartItemRow;
