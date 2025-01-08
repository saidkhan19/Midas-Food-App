import { forwardRef, useImperativeHandle, useRef } from "react";
import SearchIcon from "../../../assets/icons/search.svg?react";
import styles from "./MainNavigation.module.scss";

const Searchbox = forwardRef(function Searchbox(
  { id = "search", hidden = false },
  ref
) {
  const inputRef = useRef();

  useImperativeHandle(
    ref,
    () => ({
      focus() {
        inputRef.current.focus();
      },
    }),
    []
  );

  return (
    <div id={id} hidden={hidden} className={styles.search}>
      <input
        ref={inputRef}
        type="search"
        id="search-input"
        className={styles.searchInput}
        placeholder="Поиск блюда"
      />
      <button
        aria-controls="search-input"
        aria-label="Search"
        className={`${styles.iconButton} ${styles.searchButton}`}
      >
        <SearchIcon />
      </button>
    </div>
  );
});

export default Searchbox;
