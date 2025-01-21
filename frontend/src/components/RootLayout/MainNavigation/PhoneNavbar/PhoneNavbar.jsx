import { Link } from "react-router";

import styles from "./PhoneNavbar.module.scss";

import catalog from "../../../../constants/catalog";
import MenuOverlayLayout from "../MenuOverlayLayout";
import Searchbox from "../Searchbox";
import DropdownList from "./DropdownList";

const PhoneNavbar = () => {
  return (
    <MenuOverlayLayout>
      <div className={styles.navbarContainer}>
        <Searchbox />

        <ul className={styles.navbarList}>
          <li>
            <Link to={catalog.promotions.path} className={styles.navbarLink}>
              <img
                src={catalog.promotions.nav_image}
                alt={catalog.promotions.name}
              />
              <span>{catalog.promotions.name}</span>
            </Link>
          </li>
          <li>
            <DropdownList label="Горячее" quantity="3">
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
            </DropdownList>
          </li>
          <li>
            <DropdownList label="Холодное" quantity="3">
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
            </DropdownList>
          </li>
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
export default PhoneNavbar;
