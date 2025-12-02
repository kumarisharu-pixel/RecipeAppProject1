import { Link } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";

function RecipeCard({ meal }) {
  const { toggleFavorite, isFavorite } = useFavorites();

  return (
    <div className="bg-white shadow border border-orange-900 rounded-xl shadow-md hover:shadow-xl transition transform hover:-translate-y-1 p-3 w-full max-w-sm">
      <div className="relative">
        <img
          src={meal.strMealThumb}
          alt={meal.strMeal}
          className="rounded-lg h-48 w-full object-cover"
        />

        <button
          onClick={() => toggleFavorite(meal)}
          className="absolute top-2 right-2 bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full shadow hover:bg-white transition"
        >
          {isFavorite(meal.idMeal) ? "💜" : "🤍"}
        </button>
      </div>

      <h3 className="text-lg font-semibold mt-3">{meal.strMeal}</h3>
      <p className="text-gray-500 text-sm">{meal.strCategory}</p>

      <Link
        to={`/recipe/${meal.idMeal}`}
        className="mt-4 block text-center bg-orange-400 hover:bg-orange-500 text-white font-semibold py-2 rounded-lg transition shadow"
      >
        View Details
      </Link>
    </div>
  );
}

export default RecipeCard;   // <-- FIXED
