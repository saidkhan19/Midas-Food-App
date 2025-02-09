import styles from "./Cart.module.scss";
import Breadcrumb from "../../components/Breadcrumb/Breadcrumb";
import QuantityChip from "../../components/Cart/QuantityChip";
import CartItems from "../../components/Cart/CartItems/CartItems";

const Cart = () => {
  return (
    <>
      <div className={styles.headerContainer}>
        <h2 className={styles.header}>
          Корзина
          <QuantityChip className={styles.headerChip} />
        </h2>
        <Breadcrumb
          items={[
            { label: "Главная", path: "/" },
            { label: "Корзина", path: "/cart" },
          ]}
        />
      </div>
      <CartItems />
    </>
  );
};

export default Cart;
