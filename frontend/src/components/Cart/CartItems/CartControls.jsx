import { useEffect } from "react";
import { Link } from "react-router";
import { useDispatch, useSelector } from "react-redux";

import styles from "./CartItems.module.scss";
import { formatCurrency } from "../../../../utils/format";
import { getCartTotal } from "../../../../utils/meals";
import { retrievePromocode, cartActions } from "../../../store/cart";
import AccentGhostButton from "../../UI/AccentGhostButton/AccentGhostButton";

const CartControls = ({ cartItems }) => {
  const promocode = useSelector((state) => state.cart.promocode);
  const dispatch = useDispatch();

  const onSubmit = (e) => {
    e.preventDefault();

    const data = new FormData(e.target);
    const promocode = data.get("promocode");

    if (promocode) dispatch(retrievePromocode(promocode));
  };

  // Reset failed status on unmount
  useEffect(() => {
    return () => {
      if (promocode.status === "failed")
        dispatch(cartActions.resetPromocodeStatus());
    };
  }, [promocode, dispatch]);

  return (
    <div className={styles.cartControls}>
      <form onSubmit={onSubmit} className={styles.promocodeForm}>
        <label
          htmlFor="promocode-input"
          className={`${styles.label} ${styles.full}`}
        >
          Применить промокод:
        </label>
        <input
          type="text"
          id="promocode-input"
          className={styles.input}
          name="promocode"
          minLength={4}
          maxLength={7}
        />
        <AccentGhostButton label="Применить" className={styles.submitBtn} />
      </form>
      <p className={styles.cartTotal}>
        <span className={styles.label}>Итого к оплате:</span>
        <span className={styles.productPrice}>
          {" " + formatCurrency(getCartTotal(cartItems, promocode))}
        </span>
      </p>
      {promocode.status === "succeeded" && (
        <p
          className={`${styles.promocodeStatus} ${styles.promocodeStatusSuccess}`}
        >
          {promocode.message}
        </p>
      )}
      {promocode.status === "failed" && (
        <p
          className={`${styles.promocodeStatus} ${styles.promocodeStatusError}`}
        >
          {promocode.message}
        </p>
      )}
      <Link to="/checkout" className={styles.accentLink}>
        Оформить заказ
      </Link>
    </div>
  );
};

export default CartControls;
