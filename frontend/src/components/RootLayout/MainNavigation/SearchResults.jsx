import { Link } from "react-router";
import styles from "./MainNavigation.module.scss";

const SearchResults = ({ items }) => {
  items.length = 10; // Lazy way

  return (
    <div className={styles.searchResults}>
      <ul>
        {items.map((item) => (
          <li key={item.id} className={styles.searchResultsItem}>
            <Link to={`/${item.menu}/${item.id}`}>{item.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};
export default SearchResults;
