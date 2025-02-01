import styles from "./AddToCartButton.module.scss";
import CartIcon from "../../../assets/icons/cart.svg?react";

const AddToCartButton = () => {
  return (
    <button className={styles.button} title="Добавить в корзину">
      <CartIcon />
      <span className="sr-only">Добавить в корзину</span>
    </button>
  );
};

export default AddToCartButton;
