import { useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useQuery, keepPreviousData } from "@tanstack/react-query";

import EmptyCartIcon from "../../../assets/icons/empty-cart.svg?react";
import styles from "./CartItems.module.scss";
import { cartActions } from "../../../store/cart";
import { fetchCartItems } from "../../../../utils/services";
import Spinner from "../../UI/Spinner/Spinner";
import ErrorElement from "../../ErrorElement/ErrorElement";
import CartItemRow from "./CartItemRow";
import CartControls from "./CartControls";

const CartItems = () => {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const cartItemIds = useMemo(
    () => cartItems.map((item) => item.id),
    [cartItems]
  );

  const {
    data: meals,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["meals", "cart", ...cartItemIds],
    queryFn: ({ signal }) => fetchCartItems(signal, cartItemIds),
    placeholderData: keepPreviousData,
    staleTime: 5000,
  });

  const mealLookup = useMemo(() => {
    if (!meals) return new Map();

    let map = [];
    for (const meal of meals) {
      map.push(...meal.meal_types.map((type) => [type.id, meal]));
    }
    return new Map(map);
  }, [meals]);

  // Enhance cart data from redux, with loaded meal details
  const enhancedCartItems = useMemo(() => {
    let enhancedCartItems = cartItems;
    if (meals) {
      enhancedCartItems = [];
      for (let item of cartItems) {
        const meal = mealLookup.get(item.id);
        const meal_type = meal.meal_types.find((type) => type.id === item.id);
        enhancedCartItems.push({ ...item, details: meal_type });
      }
    }
    return enhancedCartItems;
  }, [cartItems, meals, mealLookup]);

  const handleChangeQuantity = (id, newQuantity) => {
    dispatch(cartActions.setItemQuantity({ id, newQuantity }));
  };

  const handleIncrement = (id) => {
    dispatch(cartActions.addItem({ id, quantity: 1 }));
  };

  const handleDecrement = (id) => {
    dispatch(cartActions.removeItem({ id, quantity: 1 }));
  };

  const handleDeleteItem = (id) => {
    dispatch(cartActions.deleteItemFromCart(id));
  };

  let content;

  if (isLoading) {
    content = (
      <div className={styles.fallback}>
        <Spinner />
      </div>
    );
  }

  if (isError) {
    content = (
      <div className={styles.fallback}>
        <ErrorElement />
      </div>
    );
  }

  if (meals && meals.length > 0) {
    content = (
      <>
        <table>
          <thead>
            <tr className={styles.headerRow}>
              <th>{/* Empty for styling */}</th>
              <th>Блюдо:</th>
              <th>Цена:</th>
              <th>Кол-во:</th>
              <th>Сумма:</th>
            </tr>
          </thead>
          <tbody>
            {enhancedCartItems.map((item) => {
              const meal = mealLookup.get(item.id);
              // meal may be undefined if this meal has not been loaded yet
              if (!meal) return null;

              return (
                <CartItemRow
                  key={item.id}
                  item={item}
                  meal={meal}
                  onChangeQuantity={handleChangeQuantity}
                  onIncrement={handleIncrement}
                  onDecrement={handleDecrement}
                  onDelete={handleDeleteItem}
                />
              );
            })}
          </tbody>
        </table>
        <CartControls cartItems={enhancedCartItems} />
      </>
    );
  }

  if (meals && meals.length === 0) {
    content = (
      <div className={styles.emptyCartFallback}>
        <p>Ваша корзина пуста</p>
        <EmptyCartIcon />
      </div>
    );
  }

  return <div className={styles.container}>{content}</div>;
};

export default CartItems;
