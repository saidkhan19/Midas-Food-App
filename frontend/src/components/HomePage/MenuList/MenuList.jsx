import { useRef, useState } from "react";
import { Link } from "react-router";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";

import styles from "./MenuList.module.scss";
import ArrowLeftIcon from "../../../assets/icons/slider-arrow-left.svg?react";
import ArrowRightIcon from "../../../assets/icons/slider-arrow-right.svg?react";
import HotMealsImg from "../../../assets/images/menu/hot-meals.png";
import SoupImg from "../../../assets/images/menu/soup.png";
import KhinkaliImg from "../../../assets/images/menu/khinkali.png";
import ColdSnacksImg from "../../../assets/images/menu/cold-snacks.png";
import SaladsImg from "../../../assets/images/menu/salads.png";
import BakeryImg from "../../../assets/images/menu/bakery.png";
import DessertsImg from "../../../assets/images/menu/desserts.png";
import MenuCard from "./MenuCard";

const responsive = {
  desktop: {
    breakpoint: { max: 4000, min: 1440 },
    items: 6,
    partialVisibilityGutter: 10,
  },
  tabletLarge: {
    breakpoint: { max: 1439, min: 1024 },
    items: 4,
    partialVisibilityGutter: 30,
  },
  tabletSmall: {
    breakpoint: { max: 1023, min: 768 },
    items: 3,
    partialVisibilityGutter: 30,
  },
  mobile: {
    breakpoint: { max: 767, min: 0 },
    items: 2,
    partialVisibilityGutter: 30,
  },
};

const MenuList = () => {
  const carouselRef = useRef();
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const handleBeforeChange = (nextSlide) => {
    if (carouselRef.current) {
      const { slidesToShow, totalItems } = carouselRef.current.state;

      setCanScrollPrev(nextSlide > 0);
      setCanScrollNext(nextSlide < totalItems - slidesToShow);
    }
  };

  const onLeftArrowClick = () => {
    if (carouselRef.current) {
      carouselRef.current.previous();
    }
  };

  const onRightArrowClick = () => {
    if (carouselRef.current) {
      carouselRef.current.next();
    }
  };

  return (
    <section className={styles.menuListContainer}>
      <div className={styles.header}>
        <h2 className={styles.sectionHeader}>Меню</h2>
        <div className={styles.menuControlGroup}>
          <button
            title="Предыдущий элемент"
            onClick={onLeftArrowClick}
            disabled={!canScrollPrev}
            aria-controls="carousel"
          >
            <ArrowLeftIcon />
            <span className="sr-only">Предыдущий элемент</span>
          </button>
          <button
            title="Следующий элемент"
            onClick={onRightArrowClick}
            disabled={!canScrollNext}
            aria-controls="carousel"
          >
            <ArrowRightIcon />
            <span className="sr-only">Следующий элемент</span>
          </button>
        </div>
      </div>
      <div id="carousel" role="region" aria-roledescription="carousel">
        <Carousel
          ref={carouselRef}
          responsive={responsive}
          arrows={false}
          partialVisible
          className={styles.carousel}
          itemClass={styles.menuListItem}
          beforeChange={handleBeforeChange}
        >
          <Link
            to="#"
            className={`${styles.menuCard} ${styles.menuCardPromotions}`}
          >
            <span className={styles.menuCardPromotionsPercent}>30%</span>
            <span>Акции 🔥</span>
            <span className={styles.menuCardPromotionsPercent}>20%</span>
          </Link>
          <MenuCard link="#" label="Горячие блюда" img={HotMealsImg} />
          <MenuCard link="#" label="Супы" img={SoupImg} />
          <MenuCard link="#" label="Хинкали" img={KhinkaliImg} />
          <MenuCard link="#" label="Холодные закуски" img={ColdSnacksImg} />
          <MenuCard link="#" label="Салаты" img={SaladsImg} />
          <MenuCard link="#" label="Соусы" />
          <MenuCard link="#" label="Свежая выпечка" img={BakeryImg} />
          <MenuCard link="#" label="Десерты" img={DessertsImg} />
          <MenuCard link="#" label="Напитки" />
        </Carousel>
      </div>
    </section>
  );
};
export default MenuList;
