import styles from "./Chip.module.scss";

const Chip = ({ text }) => {
  return <span className={styles.chip}>{text}</span>;
};
export default Chip;
