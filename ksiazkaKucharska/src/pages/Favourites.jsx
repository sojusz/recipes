import { Link } from "react-router"
import { useFavourite } from "../context/FavouritesContext"

function Favourites() {
  const { favourites, toggleFavourite } = useFavourite()

  return (
    <section className="page favourites-page">
      <header className="page-header">
        <p className="eyebrow">Twoja kolekcja</p>
        <h1>Ulubione przepisy</h1>
        <p className="page-intro">
          Wszystkie Twoje najlepsze wybory w jednym miejscu.
        </p>
      </header>

      {favourites.length === 0 ? (
        <div className="empty-state">
          <span className="empty-state-icon" aria-hidden="true">♡</span>
          <h2>Brak ulubionych przepisów</h2>
          <p>Dodaj przepisy, które chcesz przygotować ponownie.</p>
          <Link className="button button-primary" to="/">Znajdź przepis</Link>
        </div>
      ) : (
        <div className="recipe-grid">
          {favourites.map((recipe) => (
            <article className="recipe-card" key={recipe.id}>
              <Link className="recipe-card-link" to={`/recipes/${recipe.id}`}>
                {recipe.image && <img src={recipe.image} alt="" />}
                <div className="recipe-card-content">
                  <h2>{recipe.name}</h2>
                  <span className="text-link">Zobacz przepis →</span>
                </div>
              </Link>
              <button
                className="remove-button"
                type="button"
                onClick={() => toggleFavourite(recipe)}
              >
                Usuń
              </button>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export default Favourites
