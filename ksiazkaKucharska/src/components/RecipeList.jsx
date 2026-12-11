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
                if (!response.ok) throw new Error("Problem z baza danych")
                const data = await response.json()
                if (data.meals == null) throw new Error("Nie ma przepisow z tym skladnikiem")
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
        return <p>Ladowanie...</p>
    }

    if (error) {
        return <p>Problem: {error}</p>
    }

    return (
        <>
            <ul>
                {recipes.map((recipe) => (
                    <li key={recipe.idMeal}><Link to={`/recipes/${recipe.idMeal}`}>{recipe.strMeal}</Link></li>
                ))}
            </ul>
        </>
    )
}

export default RecipeList