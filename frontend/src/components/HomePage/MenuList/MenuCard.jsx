import { Link } from "react-router";

import styles from "./MenuList.module.scss";

const MenuCard = ({ link, label, img }) => {
  return (
    <Link to={link} className={`${styles.menuCard} ${styles.menuCardMeals}`}>
      {img && <img src={img} alt={label} className={styles.menuCardImage} />}
      <span className={styles.menuCardTitle}>{label}</span>
    </Link>
  );
};

export default MenuCard;
