import { Link } from "react-router";

import styles from "./DesktopNavbar.module.scss";

import catalog from "../../../../constants/catalog";
import Dropdown from "./Dropdown";

const DesktopNavbar = () => {
  return (
    <nav>
      <ul className={styles.desktopNavbarList}>
        <li>
          <Link to={catalog.promotions.path} className={styles.navbarLink}>
            {catalog.promotions.name} 🔥
          </Link>
        </li>
        <li>
          <Dropdown label="Горячее" className={styles.navbarLink}>
            <Link to={catalog.hotMeals.path} className={styles.dropdownLink}>
              {catalog.hotMeals.name}
            </Link>
            <Link to={catalog.soup.path} className={styles.dropdownLink}>
              {catalog.soup.name}
            </Link>
            <Link to={catalog.khinkali.path} className={styles.dropdownLink}>
              {catalog.khinkali.name}
            </Link>
          </Dropdown>
        </li>
        <li>
          <Dropdown label="Холодное" className={styles.navbarLink}>
            <Link to={catalog.coldSnacks.path} className={styles.dropdownLink}>
              {catalog.coldSnacks.name}
            </Link>
            <Link to={catalog.salads.path} className={styles.dropdownLink}>
              {catalog.salads.name}
            </Link>
            <Link to={catalog.sauce.path} className={styles.dropdownLink}>
              {catalog.sauce.name}
            </Link>
          </Dropdown>
        </li>
        <li>
          <Link to={catalog.bakery.path} className={styles.navbarLink}>
            {catalog.bakery.name}
          </Link>
        </li>
        <li>
          <Link to={catalog.desserts.path} className={styles.navbarLink}>
            {catalog.desserts.name}
          </Link>
        </li>
        <li>
          <Link to={catalog.beverages.path} className={styles.navbarLink}>
            {catalog.beverages.name}
          </Link>
        </li>
      </ul>
    </nav>
  );
};
export default DesktopNavbar;
