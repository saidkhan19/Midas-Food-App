import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";

import LogoIcon from "../../../assets/Logo.svg?react";
import ProfileIcon from "../../../assets/icons/profile.svg?react";
import CartIcon from "../../../assets/icons/cart.svg?react";
import styles from "./MainNavigation.module.scss";

import MenuSearchbox from "./MenuSearchbox";
import DesktopNavbar from "./DesktopNavbar/DesktopNavbar";
import TabletNavbar from "./TabletNavbar/TabletNavbar";
import PhoneNavbar from "./PhoneNavbar/PhoneNavbar";

const getWindowSize = (size) => {
  if (size <= 767) return "phone";
  if (size <= 1439) return "tablet";
  return "desktop";
};

const MainNavigation = () => {
  const [windowSize, setWindowSize] = useState(
    getWindowSize(window.innerWidth)
  );
  const navigationRef = useRef();

  useEffect(() => {
    const handleResize = () => setWindowSize(getWindowSize(window.innerWidth));
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      if (
        document.body.scrollTop > 15 ||
        document.documentElement.scrollTop > 15
      ) {
        navigationRef.current.classList.add(styles.topNavigationScrolled);
      } else {
        navigationRef.current.classList.remove(styles.topNavigationScrolled);
      }
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={styles.topNavigation} ref={navigationRef}>
      <div className={styles.topNavigationContainer}>
        <div className={styles.column}>
          <Link to="/">
            <LogoIcon className={styles.logo} />
          </Link>
        </div>
        <div className={styles.column}>
          {windowSize === "desktop" && <DesktopNavbar />}
          {windowSize === "tablet" && <TabletNavbar />}
          {windowSize === "phone" && <PhoneNavbar />}
        </div>
        <div className={styles.column}>
          <menu className={styles.menuList}>
            {windowSize !== "phone" && (
              <li>
                <MenuSearchbox />
              </li>
            )}
            <li>
              <button className={styles.iconButton}>
                <ProfileIcon />
              </button>
            </li>
            <li>
              <Link to="cart" className={styles.iconLink}>
                <CartIcon />
              </Link>
            </li>
          </menu>
        </div>
      </div>
    </header>
  );
};

export default MainNavigation;
