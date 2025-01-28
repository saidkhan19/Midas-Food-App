import styles from "./SortInput.module.scss";
import { options } from "./sort";

const SortInput = ({ defaultValue, onChange }) => {
  return (
    <div className={styles.inputGroup}>
      <label htmlFor="sort-input">Сортировать:</label>
      <select
        name="sort-input"
        id="sort-input"
        value={defaultValue}
        onChange={onChange}
      >
        {options.map((item, idx) => (
          <option key={idx} value={item.value}>
            {item.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default SortInput;
