import { Link } from "react-router";

import styles from "./TabletNavbar.module.scss";

import catalog from "../../../../constants/catalog";
import MenuOverlayLayout from "../MenuOverlayLayout";

const TabletNavbar = () => {
  return (
    <MenuOverlayLayout>
      <div className={styles.navbarContainer}>
        <Link to={catalog.promotions.path} className={styles.navbarPromotions}>
          <div className={styles.navbarPromotionsPercent}>30%</div>
          <p>{catalog.promotions.name} 🔥</p>
          <div className={styles.navbarPromotionsPercent}>20%</div>
        </Link>

        <ul className={styles.navbarList}>
          <li className={styles.navbarSublistContainer}>
            <div className={styles.navbarSublistHeader}>
              <p>Горячее:</p>
            </div>
            <ul className={styles.navbarSublist}>
              <li>
                <Link to={catalog.hotMeals.path} className={styles.navbarLink}>
                  <img
                    src={catalog.hotMeals.nav_image}
                    alt={catalog.hotMeals.name}
                  />
                  <span>{catalog.hotMeals.name}</span>
                </Link>
              </li>
              <li>
                <Link to={catalog.soup.path} className={styles.navbarLink}>
                  <img src={catalog.soup.nav_image} alt={catalog.soup.name} />
                  <span>{catalog.soup.name}</span>
                </Link>
              </li>
              <li>
                <Link to={catalog.khinkali.path} className={styles.navbarLink}>
                  <img
                    src={catalog.khinkali.nav_image}
                    alt={catalog.khinkali.name}
                  />
                  <span>{catalog.khinkali.name}</span>
                </Link>
              </li>
            </ul>
          </li>
          <li className={styles.navbarSublistContainer}>
            <div className={styles.navbarSublistHeader}>
              <p>Холодное:</p>
            </div>
            <ul className={styles.navbarSublist}>
              <li>
                <Link
                  to={catalog.coldSnacks.path}
                  className={styles.navbarLink}
                >
                  <img
                    src={catalog.coldSnacks.nav_image}
                    alt={catalog.coldSnacks.name}
                  />
                  <span>{catalog.coldSnacks.name}</span>
                </Link>
              </li>
              <li>
                <Link to={catalog.salads.path} className={styles.navbarLink}>
                  <img
                    src={catalog.salads.nav_image}
                    alt={catalog.salads.name}
                  />
                  <span>{catalog.salads.name}</span>
                </Link>
              </li>
              <li>
                <Link to={catalog.sauce.path} className={styles.navbarLink}>
                  <img src={catalog.sauce.nav_image} alt={catalog.sauce.name} />
                  <span>{catalog.sauce.name}</span>
                </Link>
              </li>
            </ul>
          </li>
          <div>{/* Empty space for grid */}</div>
          <li>
            <Link to={catalog.bakery.path} className={styles.navbarLink}>
              <img src={catalog.bakery.nav_image} alt={catalog.bakery.name} />
              <span>{catalog.bakery.name}</span>
            </Link>
          </li>
          <li>
            <Link to={catalog.desserts.path} className={styles.navbarLink}>
              <img
                src={catalog.desserts.nav_image}
                alt={catalog.desserts.name}
              />
              <span>{catalog.desserts.name}</span>
            </Link>
          </li>
          <li>
            <Link to={catalog.beverages.path} className={styles.navbarLink}>
              <img
                src={catalog.beverages.nav_image}
                alt={catalog.beverages.name}
              />
              <span>{catalog.beverages.name}</span>
            </Link>
          </li>
        </ul>
      </div>
    </MenuOverlayLayout>
  );
};
export default TabletNavbar;
