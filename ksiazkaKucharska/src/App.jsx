import { BrowserRouter, Routes, Route, Link } from "react-router"
import './App.css'
import Home from './pages/Home'
import Favourites from "./pages/Favourites"
import { FavouriteProvider } from "./context/FavouritesContext"
import RecipeDetails from "./pages/RecipeDetails"
import { useEffect, useState } from "react"

function App() {
  const [ingredients, setIngredients] = useState(() => {
    const saved = localStorage.getItem("ingredients")
    try {
      return saved ? JSON.parse(saved) : []
    } catch (error) {
      console.error("Error parsing ingredients from localStorage:", error)
      return []
    }
  })
  const [searchedIngredient, setSearchedIngredient] = useState("")

  useEffect(() => {
    localStorage.setItem("ingredients", JSON.stringify(ingredients))
  }, [ingredients])

  return (
    <FavouriteProvider>
      <BrowserRouter>
        <div className="app-shell">
          <nav className="site-nav" aria-label="Główna nawigacja">
            <Link className="brand" to="/">
              <span className="brand-mark" aria-hidden="true">K</span>
              <span>Książka kucharska</span>
            </Link>
            <div className="nav-links">
              <Link to="/">Strona główna</Link>
              <Link to="/favourites">Ulubione</Link>
            </div>
          </nav>
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home ingredients={ingredients} setIngredients={setIngredients} searchedIngredient={searchedIngredient} setSearchedIngredient={setSearchedIngredient} />} />
              <Route path="/favourites" element={<Favourites />} />
              <Route path="/recipes/:id" element={<RecipeDetails />} />
            </Routes>
          </main>
          <footer className="site-footer">Gotuj prosto. Jedz dobrze.</footer>
        </div>
      </BrowserRouter>
    </FavouriteProvider>
  )
}

export default App
