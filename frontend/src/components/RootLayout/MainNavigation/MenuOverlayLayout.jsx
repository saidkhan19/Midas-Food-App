import { useEffect, useRef, useState } from "react";

import styles from "./MainNavigation.module.scss";

const MenuOverlayLayout = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const overlay = useRef();

  useEffect(() => {
    if (isOpen) {
      // Prevent body from scrolling when menu is opened
      document.body.style.overflow = "hidden";

      overlay.current.style.display = "block";
      const animation = overlay.current.animate(
        { opacity: [0, 1] },
        { duration: 300, easing: "ease-out" }
      );

      return () => animation.cancel();
    } else {
      // Restore the body default
      document.body.style.overflow = "auto";

      const animation = overlay.current.animate(
        { opacity: [1, 0] },
        { duration: 300, easing: "ease-out" }
      );

      const hide = () => {
        overlay.current.style.display = "none";
      };

      animation.finished.then(hide).catch(() => {
        /* throws an error if animation is cancelled before finishing */
      });

      return () => animation.cancel();
    }
  }, [isOpen]);

  useEffect(() => {
    const container = overlay.current;
    const handleClick = (event) => {
      const anchorElement = event.target.closest("a");

      if (anchorElement && container.contains(anchorElement)) setIsOpen(false);
    };

    container.addEventListener("click", handleClick);
    return () => container.removeEventListener("click", handleClick);
  }, []);

  return (
    <nav>
      <button
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls="menu-overlay"
        className={styles.menuButton}
        onClick={() => setIsOpen((prevOpen) => !prevOpen)}
      >
        <div className={styles.menuBurger} data-open={isOpen}>
          <div className={styles.menuBurgerLine}></div>
          <div className={styles.menuBurgerLine}></div>
          <div className={styles.menuBurgerLine}></div>
        </div>
        <p className={styles.menuButtonText}>{isOpen ? "Закрыть" : "Меню"}</p>
      </button>
      <div id="menu-overlay" className={styles.menuOverlay} ref={overlay}>
        {children}
      </div>
    </nav>
  );
};
export default MenuOverlayLayout;
