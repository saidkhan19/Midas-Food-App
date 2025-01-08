import { useState } from "react";

import ArrowIcon from "../../../../assets/icons/dropdown-arrow.svg?react";
import styles from "./PhoneNavbar.module.scss";

const DropdownList = ({ label, quantity, children }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleDropdown = () => setIsOpen((prevOpen) => !prevOpen);

  return (
    <>
      <button
        aria-haspopup="menu"
        aria-expanded={isOpen}
        className={styles.dropdownBtn}
        onClick={toggleDropdown}
      >
        <div className={styles.dropdownBtnIcon}>
          <ArrowIcon />
        </div>
        <div className={styles.dropdownBtnText}>
          <span>{label}</span>
          <span className={styles.dropdownBtnTextQuantity}>{quantity} шт</span>
        </div>
      </button>
      <ul className={styles.dropdownList} data-open={isOpen}>
        {children}
      </ul>
    </>
  );
};
export default DropdownList;
