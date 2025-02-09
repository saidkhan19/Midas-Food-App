import styles from "./AddToCartButton.module.scss";
import CartIcon from "../../../assets/icons/cart.svg?react";

const AddToCartButton = (props) => {
  return (
    <button className={styles.button} title="Добавить в корзину" {...props}>
      <CartIcon />
      <span className="sr-only">Добавить в корзину</span>
    </button>
  );
};

export default AddToCartButton;
