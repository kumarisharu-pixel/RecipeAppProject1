import { useEffect, useState } from "react";
import axios from "axios";
import SearchBar from "../component/SearchBar";
import Filters from "../component/Filters";
import RecipeCard from "../component/RecipeCard";

function Home() {
  const [recipes, setRecipes] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [category, setCategory] = useState("");
  const [ingredient, setIngredient] = useState("");

  useEffect(() => {
    fetchRecipes();
  }, [searchQuery, category, ingredient]);

  async function fetchRecipes() {
    let url = "";

    if (searchQuery) {
      url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${searchQuery}`;
    } else if (category) {
      url = `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`;
    } else if (ingredient) {
      url = `https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`;
    } else {
      url = "https://www.themealdb.com/api/json/v1/1/search.php?s=";
    }

    const res = await axios.get(url);
    setRecipes(res.data.meals || []);
  }

  return (
    <div>
      <SearchBar setSearchQuery={setSearchQuery} />
      <Filters setCategory={setCategory} setIngredient={setIngredient} />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        {recipes.map((meal) => (
          <RecipeCard key={meal.idMeal} meal={meal} />
        ))}
      </div>
    </div>
  );
}

export default Home;
