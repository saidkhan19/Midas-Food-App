import { Suspense } from "react";
import { Await, useLoaderData } from "react-router";
import { useDispatch } from "react-redux";

import styles from "./HomepageHero.module.scss";
import { cartActions } from "../../../store/cart";
import { formatCurrency, formatToGrams } from "../../../../utils/format";
import Chip from "../../UI/Chip/Chip";
import AddToCartButton from "../../UI/AddToCartButton/AddToCartButton";
import Spinner from "../../UI/Spinner/Spinner";
import ErrorElement from "../../ErrorElement/ErrorElement";

const HomepageHero = () => {
  const dispatch = useDispatch();
  const { data } = useLoaderData();

  return (
    <section className={styles.heroContainer}>
      <div className={styles.heroHeader}>
        <h2>
          Доставка готовой еды
          <br />
          из фермерских
          <br />
          продуктов!
        </h2>
        <address>
          <a href="tel:+74998416729" className={styles.contactsPhone}>
            +7 (499) 841-67-29
          </a>
          <a href="mailto:delivery@midas.rest" className={styles.contactsEmail}>
            delivery@midas.rest
          </a>
        </address>
      </div>
      <div className={styles.mainFeaturedProduct}>
        <Suspense fallback={<Spinner />}>
          <Await resolve={data} errorElement={<ErrorElement />}>
            {(loadedData) => {
              const product = loadedData.featured_meals.main;
              product.details = product.meal_types[0];

              return (
                <>
                  <img src="/HeroImg.jpg" alt={product.name} />
                  <div className={styles.mainFeaturedProductDetails}>
                    <p className={styles.mainFeaturedProductTitle}>
                      {product.name}
                    </p>
                    <Chip text={formatToGrams(product.details.weight)} />
                    <p className={styles.mainFeaturedProductDescription}>
                      {product.description}
                    </p>
                    <p className={styles.mainFeaturedProductFooter}>
                      <span className={styles.productPrice}>
                        {formatCurrency(product.details.price)}
                      </span>
                      <AddToCartButton
                        onClick={() =>
                          dispatch(
                            cartActions.addItem({
                              id: product.details.id,
                              quantity: 1,
                            })
                          )
                        }
                      />
                    </p>
                  </div>
                </>
              );
            }}
          </Await>
        </Suspense>
      </div>
      <div className={styles.secondaryFeaturedProduct}>
        <Suspense>
          <Await resolve={data} errorElement={<p></p>}>
            {(loadedData) => {
              const product = loadedData.featured_meals.secondary;
              product.details = product.meal_types[0];

              return (
                <>
                  <img src="/tiramisu.png" alt={product.name} />
                  <div className={styles.secondaryFeaturedProductDetails}>
                    <p className={styles.secondaryFeaturedProductTitle}>
                      {product.name}
                    </p>
                    <Chip text={formatToGrams(product.details.weight)} />
                    <p className={styles.secondaryFeaturedProductFooter}>
                      <span className={styles.productPrice}>
                        {formatCurrency(product.details.price)}
                      </span>
                      <AddToCartButton
                        onClick={() =>
                          dispatch(
                            cartActions.addItem({
                              id: product.details.id,
                              quantity: 1,
                            })
                          )
                        }
                      />
                    </p>
                  </div>
                </>
              );
            }}
          </Await>
        </Suspense>
      </div>
    </section>
  );
};
export default HomepageHero;
