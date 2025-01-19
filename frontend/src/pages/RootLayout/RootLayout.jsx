import { Outlet } from "react-router";

import MainNavigation from "../../components/RootLayout/MainNavigation/MainNavigation";
import Footer from "../../components/RootLayout/Footer/Footer";
import styles from "./RootLayout.module.scss";

const RootLayout = () => {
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
