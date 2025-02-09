import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";

import SearchIcon from "../../../assets/icons/search.svg?react";
import styles from "./MainNavigation.module.scss";
import { menuItemQuery } from "../../../../utils/queries";
import SearchResults from "./SearchResults";
import { useQuery } from "@tanstack/react-query";
import { searchMeals } from "../../../../utils/meals";

const Searchbox = forwardRef(function Searchbox(
  { id = "search", hidden = false },
  ref
) {
  const [search, setSearch] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const throttleTimer = useRef(null);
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

  const { data: meals } = useQuery(menuItemQuery);

  const handleChange = () => {
    setSearch(inputRef.current.value);
  };

  useEffect(() => {
    if (!search || !meals) return;
    if (throttleTimer.current === null) {
      setSearchResults(searchMeals(meals, search));

      throttleTimer.current = setTimeout(() => {
        throttleTimer.current = null;
      }, 500);
    } else {
      // Make sure the last one is executed
      const timeoutId = setTimeout(() => {
        setSearchResults(searchMeals(meals, search));
      }, 500);

      return () => clearTimeout(timeoutId);
    }
  }, [search, meals]);

  return (
    <div id={id} hidden={hidden} className={styles.search}>
      <input
        ref={inputRef}
        type="search"
        id="search-input"
        className={styles.searchInput}
        value={search}
        placeholder="Поиск блюда"
        onChange={handleChange}
      />
      <button
        aria-controls="search-input"
        aria-label="Search"
        className={`${styles.iconButton} ${styles.searchButton}`}
      >
        <SearchIcon />
      </button>
      {search && <SearchResults items={searchResults} />}
    </div>
  );
});

export default Searchbox;
