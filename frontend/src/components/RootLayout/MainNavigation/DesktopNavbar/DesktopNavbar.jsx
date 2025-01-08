import { Link } from "react-router";

import styles from "./DesktopNavbar.module.scss";
import Dropdown from "./Dropdown";

const DesktopNavbar = () => {
  return (
    <nav>
      <ul className={styles.desktopNavbarList}>
        <li>
          <Link className={styles.navbarLink}>Акции 🔥</Link>
        </li>
        <li>
          <Dropdown label="Горячее" className={styles.navbarLink}>
            <Link to="/123" className={styles.dropdownLink}>
              Горячие блюда
            </Link>
            <Link className={styles.dropdownLink}>Супы</Link>
            <Link className={styles.dropdownLink}>Хинкали</Link>
          </Dropdown>
        </li>
        <li>
          <Dropdown label="Холодное" className={styles.navbarLink}>
            <Link className={styles.dropdownLink}>Холодные закуски</Link>
            <Link className={styles.dropdownLink}>Салаты</Link>
            <Link className={styles.dropdownLink}>Соусы</Link>
          </Dropdown>
        </li>
        <li>
          <Link className={styles.navbarLink}>Свежая выпечка</Link>
        </li>
        <li>
          <Link className={styles.navbarLink}>Десерты</Link>
        </li>
        <li>
          <Link className={styles.navbarLink}>Напитки</Link>
        </li>
      </ul>
    </nav>
  );
};
export default DesktopNavbar;
