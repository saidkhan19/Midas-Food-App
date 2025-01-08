import { Link } from "react-router";

import LogoIcon from "../../../assets/Logo.svg?react";
import styles from "./Footer.module.scss";

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContainer}>
        <div className={styles.footerMain}>
          <div>
            <LogoIcon className={styles.logo} />
          </div>
          <ul className={styles.footerLinks}>
            <li>
              <Link to="/feedback">Обратная связь</Link>
            </li>
            <li>
              <Link to="#">Доставка</Link>
            </li>
            <li>
              <Link to="#">Оплата</Link>
            </li>
            <li>
              <Link to="#">Контакты</Link>
            </li>
          </ul>
          <address className={styles.footerContacts}>
            <a href="tel:+74998416729" className={styles.footerContactsPhone}>
              +7 (499) 841-67-29
            </a>
            <a
              href="mailto:delivery@midas.rest"
              className={styles.footerContactsEmail}
            >
              delivery@midas.rest
            </a>
          </address>
        </div>
        <hr className={styles.footerDivider} />
        <div className={styles.footerBottom}>
          <p>
            &copy; 2009–{new Date().getFullYear()}, ООО «MIDAS», официальный
            сайт
          </p>
          <ul className={styles.footerLinksLegal}>
            <li>
              <Link to="#">Политика конфиденциальности и оферта</Link>
            </li>
            <li>
              <Link to="#">Пользовательское соглашение</Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
