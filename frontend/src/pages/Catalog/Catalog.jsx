import { useLoaderData } from "react-router";

import styles from "./Catalog.module.scss";
import Breadcrumb from "../../components/Breadcrumb/Breadcrumb";
import MealCatalog from "../../components/Catalog/MealCatalog/MealCatalog";

const Catalog = () => {
  const data = useLoaderData();
  return (
    <>
      <div className={styles.headerContainer}>
        <h2 className={styles.header}>{data.header}</h2>
        <Breadcrumb
          items={[
            { label: "Главная", path: "/" },
            { label: data.header, path: `/${data.path}` },
          ]}
        />
      </div>
      <MealCatalog />
    </>
  );
};

export default Catalog;
