import { useEffect, useState } from "react";

const getWindowSize = () => {
  const size = window.innerWidth;
  if (size <= 767) return "phone";
  if (size <= 1023) return "tablet-small";
  if (size <= 1439) return "tablet-large";
  return "desktop";
};

const useWindowSize = () => {
  const [windowSize, setWindowSize] = useState(getWindowSize());

  useEffect(() => {
    const handleResize = () => setWindowSize(getWindowSize());
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return windowSize;
};

export default useWindowSize;
