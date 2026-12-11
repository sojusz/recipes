import { createContext, useContext, useEffect, useState } from "react";

const FavouriteContext = createContext(null)

export function FavouriteProvider({ children }) {
    const [favourites, setFavourites] = useState(() => {
        const saved = localStorage.getItem("favourites")
        try {
            return saved ? JSON.parse(saved) : []
        } catch (error) {
            console.error("Error parsing favourites from localStorage:", error)
            return []
        }
    })

    useEffect(() => {
        localStorage.setItem("favourites", JSON.stringify(favourites))
    }, [favourites])

    function toggleFavourite(recipe) {
        setFavourites((prev) => {
            const isFavourite = prev.some((fav) => fav.id === recipe.id)
            if (isFavourite) {
                return prev.filter((fav) => fav.id !== recipe.id)
            } else {
                return [...prev, recipe]
            }
        })
    }

    function isFavourite(recipe) {
        return favourites.some((fav) => fav.id === recipe.id)
    }

    return (
        <FavouriteContext.Provider value={{
            favourites, toggleFavourite, isFavourite
        }}>
            {children}
        </FavouriteContext.Provider>
    )
}

export function useFavourite() {
    return useContext(FavouriteContext)
}
