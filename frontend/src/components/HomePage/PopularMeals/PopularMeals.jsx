import { Suspense } from "react";
import { Await, useLoaderData } from "react-router";

import styles from "./PopularMeals.module.scss";
import ErrorElement from "../../ErrorElement/ErrorElement";
import Spinner from "../../UI/Spinner/Spinner";
import ProductList from "../../ProductList/ProductList";

const LoadingFallback = () => {
  return (
    <div className={styles.fallbackContainer}>
      <Spinner />
    </div>
  );
};

const ErrorFallback = () => {
  return (
    <div className={styles.fallbackContainer}>
      <ErrorElement />
    </div>
  );
};

const PopularMeals = () => {
  const { data } = useLoaderData();

  return (
    <section className={styles.popularsContainer}>
      <h2 className={`${styles.sectionHeader} ${styles.mb_40}`}>
        Популярные
        <br />
        блюда
      </h2>
      <Suspense fallback={<LoadingFallback />}>
        <Await resolve={data} errorElement={<ErrorFallback />}>
          {(loadedData) => <ProductList meals={loadedData.popular_meals} />}
        </Await>
      </Suspense>
    </section>
  );
};
export default PopularMeals;
