import { createContext, useContext, useEffect, useState } from "react";

const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true); 


  useEffect(() => {
    const saved = localStorage.getItem("favorites");

    if (saved) {
      try {
        setFavorites(JSON.parse(saved));
      } catch {
        setFavorites([]);
      }
    }

    setLoading(false); 
  }, []);

  
  useEffect(() => {
    if (!loading) {
      localStorage.setItem("favorites", JSON.stringify(favorites));
    }
  }, [favorites, loading]);

  function toggleFavorite(meal) {
    setFavorites((prev) => {
      const exists = prev.some(
        (f) => String(f.idMeal) === String(meal.idMeal)
      );

      if (exists) {
        return prev.filter((f) => String(f.idMeal) !== String(meal.idMeal));
      }

      return [...prev, meal];
    });
  }

  function isFavorite(id) {
    return favorites.some(
      (meal) => String(meal.idMeal) === String(id)
    );
  }

  
  if (loading) return null;

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export const useFavorites = () => useContext(FavoritesContext);
