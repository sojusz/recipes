import { useEffect, useState } from "react"
import { Link, useParams } from "react-router"
import RatingForm from "../components/RatingForm"
import { useFavourite } from "../context/FavouritesContext"

function RecipeDetails() {
  const { id } = useParams()

  const { toggleFavourite, isFavourite } = useFavourite()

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
    return <p className="status-message">Ładowanie przepisu...</p>
  }

  if (error) {
    return <p className="status-message error-message">{error}</p>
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
    <article className="page recipe-detail">
      <Link className="back-link" to="/">← Wróć do wyszukiwania</Link>

      <header className="detail-header">
        <div>
          <p className="eyebrow">{recipe.strCategory}</p>
          <h1>{recipe.strMeal}</h1>
          <button
            className={isFavourite({ id: recipe.idMeal }) ? "button button-secondary active" : "button button-secondary"}
            type="button"
            onClick={() => toggleFavourite({ id: recipe.idMeal, name: recipe.strMeal, image: recipe.strMealThumb })}
          >
            {isFavourite({ id: recipe.idMeal }) ? "Usuń z ulubionych" : "Dodaj do ulubionych"}
          </button>
        </div>
        <img src={recipe.strMealThumb} alt={recipe.strMeal} />
      </header>

      <div className="detail-grid">
        <section className="content-card">
          <p className="section-label">Składniki</p>
          <ul className="ingredient-detail-list">
            {ingredientsWithMeasurements.map((ingredient) => (
              <li key={ingredient.name}>
                <span>{ingredient.name}</span>
                {ingredient.measurement && <span>{ingredient.measurement}</span>}
              </li>
            ))}
          </ul>
        </section>

        <section className="content-card instructions-card">
          <p className="section-label">Przygotowanie</p>
          <p className="instructions">{recipe.strInstructions}</p>
        </section>
      </div>

      <section className="rating-section">
        <p className="eyebrow">Twoja opinia</p>
        <h2>Oceń ten przepis</h2>
        <RatingForm />
      </section>
    </article>
  )
}

export default RecipeDetails