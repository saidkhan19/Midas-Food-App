import { useLayoutEffect } from "react";
import { Outlet, useLocation } from "react-router";

import MainNavigation from "../../components/RootLayout/MainNavigation/MainNavigation";
import Footer from "../../components/RootLayout/Footer/Footer";
import styles from "./RootLayout.module.scss";

const RootLayout = () => {
  const location = useLocation();
  // Scroll to top if path changes
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className={styles.container}>
      <MainNavigation />
      <main className={styles.main}>
        <h1 className="sr-only">Ресторан Midas, Доставка готовой еды.</h1>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default RootLayout;
