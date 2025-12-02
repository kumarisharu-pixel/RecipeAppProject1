import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function RecipeDetails() {
  const { id } = useParams();
  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    setLoading(true);
    setError("");

    axios
      .get(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
      .then((res) => {
        const m = res.data?.meals?.[0] || null;
        if (!cancelled) {
          setMeal(m);
          if (!m) setError("Recipe not found.");
        }
      })
      .catch(() => !cancelled && setError("Failed to load recipe."))
      .finally(() => !cancelled && setLoading(false));

    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) return <div className="p-6 text-center">Loading…</div>;
  if (error) return <div className="p-6 text-center text-red-600">{error}</div>;
  if (!meal) return null;

  // Build ingredients list (1..20)
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ing = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (ing && ing.trim()) {
      ingredients.push(`${ing}${measure ? ` — ${measure}` : ""}`);
    }
  }

  return (
    <div className="max-w-5xl mx-auto p-4">
      <Link
  to="/"
  className="inline-block mb-4 bg-white text-orange-600 font-bold px-5 py-2.5 rounded-full shadow-lg border border-orange-400 hover:bg-orange-100 transition"
>
  ← Back
</Link>

      <div className="bg-white/90 rounded-2xl shadow p-4 md:p-6">
        <div className="flex flex-col md:flex-row gap-6">
          <img
            src={meal.strMealThumb}
            alt={meal.strMeal}
            className="rounded-xl w-full md:w-1/2 object-cover"
          />

          <div className="flex-1">
            <h2 className="text-3xl font-bold mb-2">{meal.strMeal}</h2>
            <p className="text-gray-600 mb-4">
              {meal.strCategory}
              {meal.strArea ? ` • ${meal.strArea}` : ""}
            </p>

            <h3 className="font-semibold mb-2">Ingredients</h3>
            <ul className="list-disc pl-6 space-y-1">
              {ingredients.map((it, idx) => (
                <li key={idx}>{it}</li>
              ))}
            </ul>

            {meal.strYoutube && (
              <a
                href={meal.strYoutube}
                target="_blank"
                rel="noreferrer"
                className="inline-block mt-4 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg shadow transition"
              >
                ▶ Watch Video
              </a>
            )}
          </div>
        </div>

        <h3 className="font-semibold mt-6 mb-2">Instructions</h3>
        <p className="leading-7 whitespace-pre-line bg-white/70 p-4 rounded-xl">
          {meal.strInstructions}
        </p>
      </div>
    </div>
  );
}

export default RecipeDetails;
