import catalog from "../../constants/catalog";
import config from "../../config";
import { queryClient } from "../../queryClient";
import { menuItemQuery } from "../../../utils/queries";

const loader = ({ params }) => {
  const detailQueryFn = async () => {
    const response = await fetch(
      `${config.backendURL}/api/menu/${params.menuName}/${params.mealId}/`
    );

    if (!response.ok) {
      throw new Response({ message: "Could not load the meal." }, 500);
    }
    return await response.json();
  };

  const loadMealDetail = async () =>
    queryClient.ensureQueryData({
      queryKey: ["menu", params.menuName, params.mealId],
      queryFn: detailQueryFn,
      staleTime: 900_000,
      cacheTime: 900_000,
    });

  // Meal info should load instantly, since it is prefetched
  // Therefore we should be able to see item name while it is still loading
  const loadMealInfo = async () => {
    const meals = await queryClient.ensureQueryData(menuItemQuery);
    const meal = meals.find((item) => item.id === +params.mealId);
    return {
      id: meal.id,
      name: meal.name,
    };
  };

  const menu = Object.values(catalog).find(
    (meal) => meal.path === params.menuName
  );

  return {
    menuName: menu?.name,
    menuPath: menu?.path,
    meal: loadMealInfo(),
    mealDetail: loadMealDetail(),
  };
};

export { loader };
