import IngredientInput from '../components/IngredientInput'
import RecipeList from '../components/RecipeList'

function Home({ ingredients, setIngredients, searchedIngredient, setSearchedIngredient }) {

  return (
    <>
      <h1>Witaj w mojej książce kucharskiej!</h1>
      <IngredientInput ingredients={ingredients} onAdd={setIngredients} />
      <ul>
        {ingredients.map((ingredient) => (
          <li key={ingredient}>
            {ingredient}
            <button style={{ marginLeft: "5px" }} onClick={() => setSearchedIngredient(ingredient)}>Wyszukaj przepisy tego skladnika!</button>
          </li>
        ))}
      </ul>
      {(searchedIngredient) ? <RecipeList ingredient={searchedIngredient} /> : "Wybierz skladnik do wyszukania przepisow!"}
    </>
  )
}

export default Home
