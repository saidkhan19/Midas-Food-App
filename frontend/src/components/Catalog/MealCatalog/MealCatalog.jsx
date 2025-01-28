import { Suspense, useState } from "react";
import { Await, useLoaderData } from "react-router";

import styles from "./MealCatalog.module.scss";
import { options, sortMeals } from "../SortInput/sort";
import ProductList from "../../ProductList/ProductList";
import SortInput from "../SortInput/SortInput";
import Spinner from "../../UI/Spinner/Spinner";
import ErrorElement from "../../ErrorElement/ErrorElement";

const LoadingFallback = () => {
  return (
    <div className={styles.fallback}>
      <Spinner />
    </div>
  );
};

const ErrorFallback = () => {
  return (
    <div className={styles.fallback}>
      <ErrorElement />
    </div>
  );
};

const MealCatalog = () => {
  const [sorting, setSorting] = useState(options[0].value);
  const { meals } = useLoaderData();

  const handleSortChange = (e) => {
    setSorting(e.target.value);
  };

  return (
    <div className={styles.mealCatalogContainer}>
      <div className={styles.topPanel}>
        <SortInput defaultValue={sorting} onChange={handleSortChange} />
      </div>
      <Suspense fallback={<LoadingFallback />}>
        <Await resolve={meals} errorElement={<ErrorFallback />}>
          {(loadedData) => {
            const sortedMeals = sortMeals(loadedData, sorting);

            return <ProductList meals={sortedMeals} />;
          }}
        </Await>
      </Suspense>
    </div>
  );
};

export default MealCatalog;
