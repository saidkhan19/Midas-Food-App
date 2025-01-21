import styles from "./AccentGhostButton.module.scss";

const AccentGhostButton = ({ label, className, ...props }) => {
  return (
    <button className={`${styles.accentGhostButton} ${className}`} {...props}>
      {label}
    </button>
  );
};
export default AccentGhostButton;
