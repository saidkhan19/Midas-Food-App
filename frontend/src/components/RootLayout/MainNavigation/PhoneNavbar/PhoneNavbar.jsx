import { Link } from "react-router";

import styles from "./PhoneNavbar.module.scss";
import bakeryImg from "../../../../assets/images/navbar/bakery.png";
import beveragesImg from "../../../../assets/images/navbar/beverages.png";
import coldSnacksImg from "../../../../assets/images/navbar/cold-snacks.png";
import dessertsImg from "../../../../assets/images/navbar/desserts.png";
import fireImg from "../../../../assets/images/navbar/fire.png";
import hotMealsImg from "../../../../assets/images/navbar/hot-meals.png";
import khinkaliImg from "../../../../assets/images/navbar/khinkali.png";
import saladsImg from "../../../../assets/images/navbar/salads.png";
import sauceImg from "../../../../assets/images/navbar/sauce.png";
import soupImg from "../../../../assets/images/navbar/soup.png";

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
            <Link className={styles.navbarLink}>
              <img src={fireImg} alt="Promotions" />
              <span>Акции</span>
            </Link>
          </li>
          <li>
            <DropdownList label="Горячее" quantity="3">
              <li>
                <Link to="/123" className={styles.navbarLink}>
                  <img src={hotMealsImg} alt="Hot Meals" />
                  <span>Горячие блюда</span>
                </Link>
              </li>
              <li>
                <Link className={styles.navbarLink}>
                  <img src={soupImg} alt="Soup" />
                  <span>Супы</span>
                </Link>
              </li>
              <li>
                <Link className={styles.navbarLink}>
                  <img src={khinkaliImg} alt="Khinkali" />
                  <span>Хинкали</span>
                </Link>
              </li>
            </DropdownList>
          </li>
          <li>
            <DropdownList label="Холодное" quantity="3">
              <li>
                <Link className={styles.navbarLink}>
                  <img src={coldSnacksImg} alt="Cold Snacks" />
                  <span>Холодные закуски</span>
                </Link>
              </li>
              <li>
                <Link className={styles.navbarLink}>
                  <img src={saladsImg} alt="Salad" />
                  <span>Салаты</span>
                </Link>
              </li>
              <li>
                <Link className={styles.navbarLink}>
                  <img src={sauceImg} alt="Sauce" />
                  <span>Соусы</span>
                </Link>
              </li>
            </DropdownList>
          </li>
          <li>
            <Link className={styles.navbarLink}>
              <img src={bakeryImg} alt="Bakery" />
              <span>Свежая выпечка</span>
            </Link>
          </li>
          <li>
            <Link className={styles.navbarLink}>
              <img src={dessertsImg} alt="Dessert" />
              <span>Десерты</span>
            </Link>
          </li>
          <li>
            <Link className={styles.navbarLink}>
              <img src={beveragesImg} alt="Beverage" />
              <span>Напитки</span>
            </Link>
          </li>
        </ul>
      </div>
    </MenuOverlayLayout>
  );
};
export default PhoneNavbar;
