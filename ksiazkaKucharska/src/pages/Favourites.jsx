import { Link } from "react-router"
import { useFavourite } from "../context/FavouritesContext"

function Favourites() {
  const { favourites, toggleFavourite } = useFavourite()

  return (
    <section className="page favourites-page">
      <header className="page-header">
        <p className="eyebrow">Your collection</p>
        <h1>Favourite recipes</h1>
        <p className="page-intro">
          All your favourite choices in one place.
        </p>
      </header>

      {favourites.length === 0 ? (
        <div className="empty-state">
          <span className="empty-state-icon" aria-hidden="true">♡</span>
          <h2>No favourite recipes yet</h2>
          <p>Add recipes you'd like to make again.</p>
          <Link className="button button-primary" to="/">Find a recipe</Link>
        </div>
      ) : (
        <div className="recipe-grid">
          {favourites.map((recipe) => (
            <article className="recipe-card" key={recipe.id}>
              <Link className="recipe-card-link" to={`/recipes/${recipe.id}`}>
                {recipe.image && <img src={recipe.image} alt="" />}
                <div className="recipe-card-content">
                  <h2>{recipe.name}</h2>
                  <span className="text-link">View recipe →</span>
                </div>
              </Link>
              <button
                className="remove-button"
                type="button"
                onClick={() => toggleFavourite(recipe)}
              >
                Remove
              </button>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export default Favourites
