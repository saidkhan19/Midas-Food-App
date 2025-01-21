import styles from "./Spinner.module.scss";
import SpinnerIcon from "../../../assets/icons/spinner.svg?react";

const Spinner = () => {
  return (
    <div className={styles.container}>
      <div className={styles.spinner}>
        <SpinnerIcon />
      </div>
    </div>
  );
};
export default Spinner;
