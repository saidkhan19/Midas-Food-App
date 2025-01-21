import { useRef, useState } from "react";
import { Link } from "react-router";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";

import ArrowLeftIcon from "../../../assets/icons/slider-arrow-left.svg?react";
import ArrowRightIcon from "../../../assets/icons/slider-arrow-right.svg?react";
import styles from "./MenuList.module.scss";

import catalog from "../../../constants/catalog";
import MenuCard from "./MenuCard";

const responsive = {
  desktop: {
    breakpoint: { max: 4000, min: 1440 },
    items: 6,
    partialVisibilityGutter: 10,
    slidesToSlide: 4,
  },
  tabletLarge: {
    breakpoint: { max: 1439, min: 1024 },
    items: 4,
    partialVisibilityGutter: 30,
    slidesToSlide: 4,
  },
  tabletSmall: {
    breakpoint: { max: 1023, min: 768 },
    items: 3,
    partialVisibilityGutter: 30,
    slidesToSlide: 3,
  },
  mobile: {
    breakpoint: { max: 767, min: 0 },
    items: 2,
    partialVisibilityGutter: 30,
    slidesToSlide: 2,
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
            to={catalog.promotions.path}
            className={`${styles.menuCard} ${styles.menuCardPromotions}`}
          >
            <span className={styles.menuCardPromotionsPercent}>30%</span>
            <span>{catalog.promotions.name} 🔥</span>
            <span className={styles.menuCardPromotionsPercent}>20%</span>
          </Link>
          <MenuCard
            link={catalog.hotMeals.path}
            label={catalog.hotMeals.name}
            img={catalog.hotMeals.background_image}
          />
          <MenuCard
            link={catalog.soup.path}
            label={catalog.soup.name}
            img={catalog.soup.background_image}
          />
          <MenuCard
            link={catalog.khinkali.path}
            label={catalog.khinkali.name}
            img={catalog.khinkali.background_image}
          />
          <MenuCard
            link={catalog.coldSnacks.path}
            label={catalog.coldSnacks.name}
            img={catalog.coldSnacks.background_image}
          />
          <MenuCard
            link={catalog.salads.path}
            label={catalog.salads.name}
            img={catalog.salads.background_image}
          />
          <MenuCard link={catalog.sauce.path} label={catalog.sauce.name} />
          <MenuCard
            link={catalog.bakery.path}
            label={catalog.bakery.name}
            img={catalog.bakery.background_image}
          />
          <MenuCard
            link={catalog.desserts.path}
            label={catalog.desserts.name}
            img={catalog.desserts.background_image}
          />
          <MenuCard
            link={catalog.beverages.path}
            label={catalog.beverages.name}
          />
        </Carousel>
      </div>
    </section>
  );
};
export default MenuList;
