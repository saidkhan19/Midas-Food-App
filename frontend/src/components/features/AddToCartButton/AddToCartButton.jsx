import styles from "./AddToCartButton.module.scss";
import CartIcon from "../../../assets/icons/cart.svg?react";

const AddToCartButton = () => {
  return (
    <button className={styles.button} title="Add to cart">
      <CartIcon />
      <span className="sr-only">Add to cart</span>
    </button>
  );
};

export default AddToCartButton;
