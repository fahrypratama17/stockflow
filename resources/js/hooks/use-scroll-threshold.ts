import { useEffect, useState } from "react";

const useScrollThreshold = (threshold = 32) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const updateScroll = () => {
      setIsScrolled(window.scrollY > threshold);
    };

    updateScroll();

    window.addEventListener("scroll", updateScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", updateScroll);
    };
  }, [threshold]);

  return isScrolled;
};

export default useScrollThreshold;
