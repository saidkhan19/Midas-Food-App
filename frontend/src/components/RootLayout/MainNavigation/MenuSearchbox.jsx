import { useCallback, useEffect, useRef, useState } from "react";

import SearchIcon from "../../../assets/icons/search.svg?react";
import styles from "./MainNavigation.module.scss";

import Searchbox from "./Searchbox";

const MenuSearchbox = () => {
  const [isSearchVisible, setIsSearchVisible] = useState(false);
  const searchRef = useRef();
  const searchInputRef = useRef();

  const handleClick = () => setIsSearchVisible(true);
  const hideSearch = () => setIsSearchVisible(false);

  const handleClickOutside = useCallback((e) => {
    if (searchRef.current && !searchRef.current.contains(e.target))
      hideSearch();
  }, []);

  useEffect(() => {
    if (isSearchVisible) {
      searchInputRef.current.focus();
      document.addEventListener("mousedown", handleClickOutside);

      return () =>
        document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [isSearchVisible, handleClickOutside]);

  return (
    <div ref={searchRef}>
      <button
        className={styles.iconButton}
        hidden={isSearchVisible}
        aria-expanded={isSearchVisible}
        aria-controls="search"
        aria-label="Reveal search input"
        onClick={handleClick}
      >
        <SearchIcon />
      </button>
      <Searchbox id="search" hidden={!isSearchVisible} ref={searchInputRef} />
    </div>
  );
};

export default MenuSearchbox;
