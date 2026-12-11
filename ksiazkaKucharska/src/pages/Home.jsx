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
        <p className="eyebrow">Proste gotowanie zaczyna się tutaj</p>
        <h1>Co masz dziś w kuchni?</h1>
        <p className="page-intro">
          Dodaj składniki, a znajdziemy dla Ciebie inspirujące przepisy.
        </p>
      </header>

      <div className="search-panel">
        <IngredientInput ingredients={ingredients} onAdd={setIngredients} />

        {ingredients.length > 0 && (
          <div className="ingredient-section">
            <p className="section-label">Twoje składniki</p>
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
                  aria-label={`Usuń składnik ${ingredient}`}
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
              <p className="eyebrow">Wyniki wyszukiwania</p>
              <h2>Przepisy z: {searchedIngredient}</h2>
            </div>
            <RecipeList ingredient={searchedIngredient} />
          </>
        ) : (
          <div className="empty-state compact">
            <h2>Wybierz składnik</h2>
            <p>Kliknij jeden ze swoich składników, aby zobaczyć przepisy.</p>
          </div>
        )}
      </div>
    </section>
  )
}

export default Home
