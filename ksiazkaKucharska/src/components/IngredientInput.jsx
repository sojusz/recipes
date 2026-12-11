import { useState } from "react"

function IngredientInput({ ingredients, onAdd }) {
  const [name, setName] = useState("")

  return (
    <div>
      <label htmlFor="ingredient">Ingredient:</label>
      <input type="text" id="ingredient" name="ingredient" onChange={(e) => setName(e.target.value)} value={name} />
      <button onClick={
        () => {
          if (!ingredients.includes(name.toLowerCase().trim()) && name.trim() !== "") {
            onAdd([...ingredients, name.toLowerCase().trim()])
            setName("")
          }
        }
      }>Add Ingredient</button>
    </div>
  )
}

export default IngredientInput