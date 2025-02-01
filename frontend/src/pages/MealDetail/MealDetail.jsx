import { Suspense } from "react";
import { Await, useLoaderData } from "react-router";

import styles from "./MealDetail.module.scss";
import Breadcrumb from "../../components/Breadcrumb/Breadcrumb";
import Meal from "../../components/MealDetail/Meal/Meal";

const MealDetail = () => {
  const { menuPath, menuName, meal } = useLoaderData();

  return (
    <>
      <Suspense>
        <Await resolve={meal} errorElement={<div></div>}>
          {(loadedMeal) => (
            <div className={styles.headerContainer}>
              <h2 className={styles.header}>{loadedMeal.name}</h2>
              <Breadcrumb
                items={[
                  { label: "Главная", path: "/" },
                  { label: menuName, path: `/${menuPath}` },
                  {
                    label: loadedMeal.name,
                    path: `/${menuPath}/${loadedMeal.id}`,
                  },
                ]}
              />
            </div>
          )}
        </Await>
      </Suspense>
      <Meal />
    </>
  );
};

export default MealDetail;
