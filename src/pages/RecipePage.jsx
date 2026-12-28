import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getIngredients } from "../utils/ingredientHelper";

function RecipePage() {
  const { id } = useParams();

  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchRecipe() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch recipe");
        }

        const data = await response.json();

        if (!data.meals || data.meals.length === 0) {
          throw new Error("Recipe not found");
        }

        setRecipe(data.meals[0]);
      } catch (err) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    }

    fetchRecipe();
  }, [id]);

  if (loading) {
    return <p>Loading recipe...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  if (!recipe) {
    return <p>Recipe not found</p>;
  }

  const ingredients = getIngredients(recipe);

  return (
    <div className="recipe-detail">
      <Link to="/">← Back to Recipes</Link>

      <h1>{recipe.strMeal}</h1>

      <img
        src={recipe.strMealThumb}
        alt={recipe.strMeal}
        width="350"
      />

      <p>Category: {recipe.strCategory}</p>
      <p>Cuisine: {recipe.strArea}</p>

      <h2>Ingredients</h2>

      {ingredients.length > 0 ? (
        <ul>
          {ingredients.map((item, index) => (
            <li key={index}>
              {item.measure} {item.ingredient}
            </li>
          ))}
        </ul>
      ) : (
        <p>No ingredients available.</p>
      )}

      <h2>Instructions</h2>

      <p>{recipe.strInstructions}</p>
    </div>
  );
}

export default RecipePage;