import { useEffect, useState } from "react";

import styles from "./ProductList.module.scss";

import useWindowSize from "../../hooks/useWindowSize";
import ProductCard from "../ProductCard/ProductCard";
import AccentGhostButton from "../UI/AccentGhostButton/AccentGhostButton";

const ITEMS_ON_MOBILE = 8;

const ProductList = ({ meals }) => {
  const windowSize = useWindowSize();
  const [numberOfItems, setNumberOfItems] = useState(meals.length);

  const isPhone = windowSize === "phone";
  const arrayLength = meals.length;

  useEffect(() => {
    if (isPhone) setNumberOfItems(ITEMS_ON_MOBILE);
    else setNumberOfItems(arrayLength);
  }, [arrayLength, isPhone]);

  return (
    <>
      <ul className={styles.productList}>
        {meals.slice(0, numberOfItems).map((meal) => (
          <li key={meal.id}>
            <ProductCard meal={meal} />
          </li>
        ))}
      </ul>
      {isPhone && numberOfItems < arrayLength && (
        <div className={styles.buttonContainer}>
          <AccentGhostButton
            label="Показать еще"
            className={styles.showMoreButton}
            onClick={() =>
              setNumberOfItems((prevNumber) => prevNumber + ITEMS_ON_MOBILE)
            }
          />
        </div>
      )}
    </>
  );
};
export default ProductList;
