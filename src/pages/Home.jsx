import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import RecipeCard from "../components/RecipeCard";
import "../App.css";

function Home() {
  const [search, setSearch] = useState("paneer");
  const [recipes, setRecipes] = useState([]);
  const [favourites, setFavourites] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchRecipes = async (dish) => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(dish)}`
      );

      if (!response.ok) {
        throw new Error("Unable to load recipes. Please try again.");
      }

      const data = await response.json();
      setRecipes(data.meals || []);
    } catch (err) {
      setError(err.message);
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecipes("paneer");
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchRecipes(search.trim());
  };

  const toggleFavourite = (id) => {
    setFavourites((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  return (
    <div className="app">
      <Header />

      <main className="recipe-container">
        <h2>Explore Real Recipes</h2>

        <form onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search recipes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-box"
          />
          <button type="submit">Search</button>
        </form>

        {loading && <p>Loading recipes...</p>}

        {error && <p>{error}</p>}

        {!loading && !error && recipes.length === 0 && (
          <p>No recipes found!</p>
        )}

        <div className="recipe-grid">
          {recipes.map((meal) => {
            const ingredients = [];

            for (let i = 1; i <= 20; i++) {
              const ingredient = meal[`strIngredient${i}`]?.trim();
              const measure = meal[`strMeasure${i}`]?.trim();

              if (ingredient) {
                ingredients.push(
                  measure ? `${measure} ${ingredient}` : ingredient
                );
              }
            }

            const recipe = {
              id: meal.idMeal,
              name: meal.strMeal,
              category: meal.strCategory,
              time: "See instructions",
              image: meal.strMealThumb,
              ingredients,
            };

            return (
              <div key={meal.idMeal}>
                <Link
                  to={`/recipe/${meal.idMeal}`}
                  style={{ textDecoration: "none", color: "inherit" }}
                >
                  <RecipeCard
                    recipe={recipe}
                    isFavourite={favourites.includes(meal.idMeal)}
                    onToggleFavourite={toggleFavourite}
                  />
                </Link>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}

export default Home;