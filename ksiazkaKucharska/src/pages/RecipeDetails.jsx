import { useEffect, useState } from "react"
import { Link, useParams } from "react-router"

function RecipeDetails() {
  const { id } = useParams()

  const [loading, setLoading] = useState(true)
  const [recipe, setRecipe] = useState(null)
  const [error, setError] = useState("")

  useEffect(() => {
    async function loadRecipe() {
      setError("")
      setLoading(true)
      try {
        const response = await fetch("https://www.themealdb.com/api/json/v1/1/lookup.php?i=" + id)
        if (!response.ok) throw new Error("Problem z baza danych")
        const data = await response.json()
        if (data.meals == null) throw new Error("Nie ma takiego przepisu w bazie danych")
        setRecipe(data.meals[0])
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    loadRecipe()
  }, [id])

  if (loading) {
    return <p>Ladowanie...</p>
  }

  if (error) {
    return <p>Problem: {error}</p>
  }

  const ingredientsWithMeasurements = []

  for (let i = 1; i <= 20; i++) {
    if (recipe["strIngredient" + i]) {
      ingredientsWithMeasurements.push({
        "name": recipe["strIngredient" + i],
        "measurement": recipe["strMeasure" + i]
      })
    }
  }

  return (
    <div>
      <Link to={"/"}>Back</Link>
      <h1>Szczegóły przepisu na</h1>
      <h2>{recipe.strMeal}</h2>
      <img src={recipe.strMealThumb} alt={recipe.strMeal} />
      <p>Kategoria: {recipe.strCategory}</p>
      Skladniki:
      <ul>
        {ingredientsWithMeasurements.map((ingredient) => (
          <li key={ingredient.name}>
            {ingredient.name}{ingredient.measurement ? `: ${ingredient.measurement}` : ""}
          </li>
        ))}
      </ul>
      <p>Instrukcja: {recipe.strInstructions}</p>
    </div>
  )
}

export default RecipeDetails