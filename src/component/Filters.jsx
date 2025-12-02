import { useEffect, useState } from "react";
import axios from "axios";

function Filters({ setCategory, setIngredient }) {
  const [categories, setCategories] = useState([]);
  const [ingredients, setIngredients] = useState([]);

  useEffect(() => {
    axios
      .get("https://www.themealdb.com/api/json/v1/1/list.php?c=list")
      .then((res) => setCategories(res.data.meals));

    axios
      .get("https://www.themealdb.com/api/json/v1/1/list.php?i=list")
      .then((res) => setIngredients(res.data.meals));
  }, []);

  return (
    <div className="bg-gradient-to-r from-orange-300 via-orange-200 to-yellow-100 p-6 rounded-2xl shadow border border-orange shadow-md mt-6 flex flex-col md:flex-row gap-6 justify-center items-center">

      {/* Category Filter */}
      <select
        onChange={(e) => setCategory(e.target.value)}
        className="w-64 p-3 rounded-xl bg-white shadow border focus:ring-2 focus:ring-pastel-purple transition"
      >
        <option value="">Filter by Category</option>
        {categories.map((cat) => (
          <option key={cat.strCategory} value={cat.strCategory}>
            {cat.strCategory}
          </option>
        ))}
      </select>

      {/* Ingredient Filter */}
      <select
        onChange={(e) => setIngredient(e.target.value)}
        className="w-64 p-3 rounded-xl bg-white shadow border focus:ring-2 focus:ring-pastel-blue transition"
      >
        <option value="">Filter by Ingredient</option>
        {ingredients.slice(0, 30).map((ing) => (
          <option key={ing.idIngredient} value={ing.strIngredient}>
            {ing.strIngredient}
          </option>
        ))}
      </select>
    </div>
  );
}

export default Filters;
