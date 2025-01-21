import bakeryNavImg from "../assets/images/navbar/bakery.png";
import beveragesNavImg from "../assets/images/navbar/beverages.png";
import coldSnacksNavImg from "../assets/images/navbar/cold-snacks.png";
import dessertsNavImg from "../assets/images/navbar/desserts.png";
import fireNavImg from "../assets/images/navbar/fire.png";
import hotMealsNavImg from "../assets/images/navbar/hot-meals.png";
import khinkaliNavImg from "../assets/images/navbar/khinkali.png";
import saladsNavImg from "../assets/images/navbar/salads.png";
import sauceNavImg from "../assets/images/navbar/sauce.png";
import soupNavImg from "../assets/images/navbar/soup.png";

import hotMealsImg from "../assets/images/menu/hot-meals.png";
import soupImg from "../assets/images/menu/soup.png";
import khinkaliImg from "../assets/images/menu/khinkali.png";
import coldSnacksImg from "../assets/images/menu/cold-snacks.png";
import saladsImg from "../assets/images/menu/salads.png";
import bakeryImg from "../assets/images/menu/bakery.png";
import dessertsImg from "../assets/images/menu/desserts.png";

export default {
  promotions: {
    name: "Акции",
    path: "promotions",
    nav_image: fireNavImg,
    background_image: undefined,
  },
  hotMeals: {
    name: "Горячие блюда",
    path: "hot-meals",
    nav_image: hotMealsNavImg,
    background_image: hotMealsImg,
  },
  soup: {
    name: "Супы",
    path: "soup",
    nav_image: soupNavImg,
    background_image: soupImg,
  },
  khinkali: {
    name: "Хинкали",
    path: "khinkali",
    nav_image: khinkaliNavImg,
    background_image: khinkaliImg,
  },
  coldSnacks: {
    name: "Холодные закуски",
    path: "cold-snacks",
    nav_image: coldSnacksNavImg,
    background_image: coldSnacksImg,
  },
  salads: {
    name: "Салаты",
    path: "salads",
    nav_image: saladsNavImg,
    background_image: saladsImg,
  },
  sauce: {
    name: "Соусы",
    path: "sauce",
    nav_image: sauceNavImg,
    background_image: undefined,
  },
  bakery: {
    name: "Свежая выпечка",
    path: "bakery",
    nav_image: bakeryNavImg,
    background_image: bakeryImg,
  },
  desserts: {
    name: "Десерты",
    path: "desserts",
    nav_image: dessertsNavImg,
    background_image: dessertsImg,
  },
  beverages: {
    name: "Напитки",
    path: "beverages",
    nav_image: beveragesNavImg,
    background_image: undefined,
  },
};
