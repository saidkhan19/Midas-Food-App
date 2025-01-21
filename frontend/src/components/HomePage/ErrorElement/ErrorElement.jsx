import styles from "./ErrorElement.module.scss";
import ErrorIcon from "../../../assets/icons/error.svg?react";

const ErrorElement = () => {
  return (
    <div className={styles.errorContainer}>
      <p>
        <ErrorIcon />
        <span>Упс... Что-то пошло не так. Пожалуйста попробуйте позже.</span>
      </p>
    </div>
  );
};
export default ErrorElement;
