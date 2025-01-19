import { Suspense } from "react";
import { Await, useLoaderData } from "react-router";

import styles from "./PopularMeals.module.scss";
import ProductCard from "../../ProductCard/ProductCard";

const PopularMeals = () => {
  const { data } = useLoaderData();

  return (
    <section className={styles.popularsContainer}>
      <h2 className={styles.sectionHeader}>
        Популярные
        <br />
        блюда
      </h2>
      <ul className={styles.popularsList}>
        <Suspense>
          <Await resolve={data} errorElement={<p>Error loading</p>}>
            {(loadedData) =>
              loadedData.popular_meals.map((meal) => (
                <ProductCard meal={meal} key={meal.id} />
              ))
            }
          </Await>
        </Suspense>
      </ul>
    </section>
  );
};
export default PopularMeals;
