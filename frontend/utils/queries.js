import config from "../src/config";

export const menuItemQuery = {
  queryKey: ["menu-items"],
  queryFn: async () => {
    const response = await fetch(`${config.backendURL}/api/menu/items/`);

    if (!response.ok) {
      throw new Response({ message: "Could not load the meals." }, 500);
    }
    return await response.json();
  },
  staleTime: Infinity,
  cacheTime: Infinity,
};
