import IngredientInput from '../components/IngredientInput'
import RecipeList from '../components/RecipeList'

function Home({ ingredients, setIngredients, searchedIngredient, setSearchedIngredient }) {
  function removeIngredient(ingredient) {
    setIngredients(ingredients.filter((item) => item !== ingredient))
    if (searchedIngredient === ingredient) {
      setSearchedIngredient("")
    }
  }

  return (
    <section className="page home-page">
      <header className="hero-section">
        <p className="eyebrow">Simple cooking starts here</p>
        <h1>What's in your kitchen today?</h1>
        <p className="page-intro">
          Add your ingredients and we'll find inspiring recipes for you.
        </p>
      </header>

      <div className="search-panel">
        <IngredientInput ingredients={ingredients} onAdd={setIngredients} />

        {ingredients.length > 0 && (
          <div className="ingredient-section">
            <p className="section-label">Your ingredients</p>
            <ul className="ingredient-list">
              {ingredients.map((ingredient) => (
              <li className="ingredient-item" key={ingredient}>
                  <button
                    className={searchedIngredient === ingredient ? "ingredient-chip active" : "ingredient-chip"}
                    type="button"
                    onClick={() => setSearchedIngredient(ingredient)}
                  >
                    {ingredient}
                  </button>
                <button
                  className="remove-ingredient"
                  type="button"
                  aria-label={`Remove ${ingredient}`}
                  onClick={() => removeIngredient(ingredient)}
                >
                  ×
                </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="results-section">
        {searchedIngredient ? (
          <>
            <div className="results-heading">
              <p className="eyebrow">Search results</p>
              <h2>Recipes with: {searchedIngredient}</h2>
            </div>
            <RecipeList ingredient={searchedIngredient} />
          </>
        ) : (
          <div className="empty-state compact">
            <h2>Choose an ingredient</h2>
            <p>Select one of your ingredients to see recipes.</p>
          </div>
        )}
      </div>
    </section>
  )
}

export default Home
