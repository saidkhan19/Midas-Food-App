import {
  useEffect,
  useRef,
  useState,
  useCallback,
  cloneElement,
  Children,
} from "react";

import ArrowIcon from "../../../../assets/icons/dropdown-arrow.svg?react";
import styles from "./DesktopNavbar.module.scss";

const Dropdown = ({ label, className, children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef();

  const toggleDropdown = () => setIsOpen((prevOpen) => !prevOpen);
  const closeDropdown = () => setIsOpen(false);

  const handleClickOutside = useCallback((e) => {
    if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
      closeDropdown();
    }
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      return () =>
        document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [isOpen, handleClickOutside]);

  return (
    <div className={styles.dropdownContainer} ref={dropdownRef}>
      <button
        aria-haspopup="menu"
        aria-expanded={isOpen}
        className={`${styles.dropdownButton} ${className}`}
        onClick={toggleDropdown}
      >
        <span>{label}</span>
        <span
          className={`${styles.dropdownIcon} ${isOpen ? styles.rotate180 : ""}`}
        >
          <ArrowIcon />
        </span>
      </button>
      {isOpen && (
        <ul className={styles.dropdownMenu}>
          {Children.map(children, (child, idx) => (
            <li key={idx} className={styles.dropdownItem}>
              {cloneElement(child, { onClick: () => closeDropdown() })}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Dropdown;
