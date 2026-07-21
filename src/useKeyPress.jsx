import { useEffect } from "react";

export const useKeyPress = (key, callback) => {
  useEffect(() => {
    function handle(e) {
      if (e.key === key) {
        callback(e);
      }
    }

    window.addEventListener("keydown", handle);

    return () => {
      window.removeEventListener("keydown", handle);
    };
  }, [key, callback]);
};
