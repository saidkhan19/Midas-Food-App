import { Link } from "react-router";
import { useSelector } from "react-redux";

import CartIcon from "../../../assets/icons/cart.svg?react";
import styles from "./MainNavigation.module.scss";

const CartLink = () => {
  const quantity = useSelector((state) => state.cart.items.length);

  return (
    <Link to="cart" className={`${styles.iconLink} ${styles.cartLink}`}>
      {quantity > 0 && <span className={styles.cartLinkChip}>{quantity}</span>}
      <CartIcon />
    </Link>
  );
};
export default CartLink;
