import config from "../src/config";

export const fetchCartItems = async (signal, cartItemIds) => {
  const response = await fetch(`${config.backendURL}/api/selected-meals/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ product_ids: cartItemIds }),
    signal,
  });

  if (!response.ok) {
    throw new Error(
      "Could not load the meals. Status code - " + response.status
    );
  }

  return await response.json();
};
