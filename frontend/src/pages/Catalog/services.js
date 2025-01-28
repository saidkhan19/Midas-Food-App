import catalog from "../../constants/catalog";
import config from "../../config";

const loader = ({ params }) => {
  const loadData = async () => {
    const response = await fetch(
      `${config.backendURL}/api/menu/${params.menuName}`
    );

    if (!response.ok) {
      throw new Response({ message: "Could not load homepage data." }, 500);
    }
    return await response.json();
  };

  const menu = Object.values(catalog).find(
    (meal) => meal.path === params.menuName
  );

  return {
    header: menu?.name,
    path: menu?.path,
    meals: loadData(),
  };
};

export { loader };
