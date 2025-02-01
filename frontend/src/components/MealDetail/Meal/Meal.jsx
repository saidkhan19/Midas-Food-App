import { Suspense } from "react";
import { Await, useLoaderData } from "react-router";

import styles from "./Meal.module.scss";
import MealTypeItem from "./MealTypeItem";
import ErrorElement from "../../ErrorElement/ErrorElement";
import Spinner from "../../UI/Spinner/Spinner";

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

const Meal = () => {
  const { mealDetail } = useLoaderData();

  return (
    <div className={styles.container}>
      <Suspense fallback={<LoadingFallback />}>
        <Await resolve={mealDetail} errorElement={<ErrorFallback />}>
          {(details) => (
            <div className={styles.mealDetailContainer}>
              <div className={styles.mealImage}>
                <img src={details.image} alt={details.name} />
              </div>
              <div className={styles.mealDetail}>
                <div className={styles.mealTypes}>
                  <p className={styles.mealDetailHeader}>Разновидность:</p>
                  <ul>
                    {details.meal_types.map((item) => (
                      <MealTypeItem key={item.id} mealType={item} />
                    ))}
                  </ul>
                </div>
                <div className={styles.mealDescription}>
                  <p className={styles.mealDetailHeader}>Описание:</p>
                  <p className={styles.mealDescriptionText}>
                    {details.description}
                  </p>
                </div>
              </div>
            </div>
          )}
        </Await>
      </Suspense>
    </div>
  );
};

export default Meal;
