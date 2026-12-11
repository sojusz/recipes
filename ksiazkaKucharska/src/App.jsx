import { BrowserRouter, Routes, Route, Link } from "react-router"
import './App.css'
import Home from './pages/Home'
import Favourites from "./pages/Favourites"
import RecipeDetails from "./pages/RecipeDetails"
import { useEffect, useState } from "react"

function App() {
  const [ingredients, setIngredients] = useState(() => {
    const saved = localStorage.getItem("ingredients")
    return saved ? JSON.parse(saved) : []
  })
  const [searchedIngredient, setSearchedIngredient] = useState("")

  useEffect(() => {
    localStorage.setItem("ingredients", JSON.stringify(ingredients))
  }, [ingredients])

  return (
    <>
      <BrowserRouter>
        <nav>
          <Link to="/">Start</Link> |
          <Link to="/favourites">Ulubione</Link>
        </nav>
        <Routes>
          <Route path="/" element={<Home ingredients={ingredients} setIngredients={setIngredients} searchedIngredient={searchedIngredient} setSearchedIngredient={setSearchedIngredient} />} />
          <Route path="/favourites" element={<Favourites />} />
          <Route path="/recipes/:id" element={<RecipeDetails />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
