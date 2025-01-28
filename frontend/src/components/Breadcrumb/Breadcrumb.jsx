import { Link } from "react-router";

import styles from "./Breadcrumb.module.scss";

const Breadcrumb = ({ items }) => {
  return (
    <span className={styles.breadcrumb}>
      {items.map((item, idx) => (
        <span key={idx}>
          <Link
            to={item.path}
            className={idx < items.length - 1 ? styles.link : styles.linkActive}
          >
            {item.label}
          </Link>
          {idx < items.length - 1 && (
            <span className={styles.separator}>/</span>
          )}
        </span>
      ))}
    </span>
  );
};

export default Breadcrumb;
