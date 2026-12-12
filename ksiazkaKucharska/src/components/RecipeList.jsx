import { useEffect, useState } from "react"
import { Link } from "react-router"

function RecipeList({ ingredient }) {
    const [loading, setLoading] = useState(true)
    const [recipes, setRecipes] = useState([])
    const [error, setError] = useState("")

    useEffect(() => {
        async function loadRecipes() {
            setError("")
            setLoading(true)
            try {
                const response = await fetch("https://www.themealdb.com/api/json/v1/1/filter.php?i=" + ingredient)
                if (!response.ok) throw new Error("There was a problem with the recipe database")
                const data = await response.json()
                if (data.meals == null) throw new Error("No recipes found with this ingredient")
                setRecipes(data.meals)
            } catch (err) {
                setError(err.message)
            } finally {
                setLoading(false)
            }
        }
        loadRecipes()
    }, [ingredient])

    if (loading) {
        return <p className="status-message">Loading recipes...</p>
    }

    if (error) {
        return <p className="status-message error-message">{error}</p>
    }

    return (
        <div className="recipe-grid">
            {recipes.map((recipe) => (
                <article className="recipe-card" key={recipe.idMeal}>
                    <Link className="recipe-card-link" to={`/recipes/${recipe.idMeal}`}>
                        <img src={recipe.strMealThumb} alt="" />
                        <div className="recipe-card-content">
                            <h3>{recipe.strMeal}</h3>
                            <span className="text-link">View recipe →</span>
                        </div>
                    </Link>
                </article>
            ))}
        </div>
    )
}

export default RecipeList