import config from "../../config";

const loader = async () => {
  const loadData = async () => {
    const response = await fetch(
      `${config.backendURL}/api/homepage/?popular_limit=12`
    );

    if (!response.ok) {
      throw new Response({ message: "Could not load homepage data." }, 500);
    }
    return await response.json();
  };

  return {
    data: loadData(),
  };
};

export { loader };
