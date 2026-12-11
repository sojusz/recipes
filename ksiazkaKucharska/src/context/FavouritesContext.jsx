import { createContext, useContext, useState } from "react";

const FavouriteContext = createContext(null)

export function FavouriteProvider() {
    const [favourite, setFavourite] = useState([])
    return (
        <FavouriteContext.Provider value={{ favourite, setFavourite }}>
            {childern}
        </FavouriteContext.Provider>
    )
}

export function useFavourite() {
    return useContext(FavouriteContext)
}
