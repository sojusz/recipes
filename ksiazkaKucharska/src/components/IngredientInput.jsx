import { useState } from "react"

function IngredientInput({ ingredients, onAdd }) {
  const [name, setName] = useState("")

  return (
    <form
      className="ingredient-form"
      onSubmit={(event) => {
        event.preventDefault()
        const normalizedName = name.toLowerCase().trim()
        if (!ingredients.includes(normalizedName) && normalizedName) {
          onAdd([...ingredients, normalizedName])
          setName("")
        }
      }}
    >
      <label htmlFor="ingredient">Add an ingredient</label>
      <div className="input-button-group">
        <input
          type="text"
          id="ingredient"
          name="ingredient"
          placeholder="e.g. tomato"
          onChange={(event) => setName(event.target.value)}
          value={name}
        />
        <button className="button button-primary" type="submit">Add</button>
      </div>
    </form>
  )
}

export default IngredientInput