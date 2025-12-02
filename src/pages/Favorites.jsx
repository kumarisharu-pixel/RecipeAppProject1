// src/pages/Favorites.jsx
import { Link } from "react-router-dom";


import { useFavorites } from "../context/FavoritesContext";

function Favorites() {
  const { favorites, toggleFavorite } = useFavorites();

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">💜 Your Favorite Recipes</h1>

      {favorites.length === 0 ? (
        <p className="text-gray-600 text-center mt-10">
          No favorites yet. Go add some delicious meals! 🍽️
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {favorites.map((meal) => (
            <div
              key={meal.idMeal}
              className="bg-white shadow p-4 rounded-xl hover:shadow-lg transition"
            >
              <img
                src={meal.strMealThumb}
                className="rounded-xl mb-3"
                alt={meal.strMeal}
              />

              <h2 className="text-xl font-semibold">{meal.strMeal}</h2>
              <p className="text-gray-500">{meal.strCategory}</p>

              <div className="flex justify-between mt-3">
                <Link
                  to={`/recipe/${meal.idMeal}`}
                  className="text-purple-600 font-semibold"
                >
                  View Details
                </Link>

                <button
                  onClick={() => toggleFavorite(meal)}
                  className="text-red-500"
                >
                  ❌ Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Favorites;
