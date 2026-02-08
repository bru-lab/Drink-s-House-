import {useState, createContext, useContext} from 'react'

export const FavoriteContext = createContext()
FavoriteContext.displayName = 'Favorites'

const FavoriteContextProvider = ({children}) => {

    const[favorite, setFavorite] = useState([])


    return (
        <FavoriteContext.Provider
            value={{favorite, setFavorite}}
        >
            {children}
        </FavoriteContext.Provider>
    )
}

export default FavoriteContextProvider


export const useFavorite = () => {
    const {favorite, setFavorite} = useContext(FavoriteContext)

    function addFavorite(newFavorite){
        const repitedFavorite = favorite.some(item => item.id === newFavorite.id)

        let newList = [...favorite]

        if(!repitedFavorite){
            newList.push(newFavorite)
            return setFavorite(newList)
        }

        newList.splice(newList.indexOf(newFavorite), 1)
        return setFavorite(newList)
    }
    return {
        favorite,
        addFavorite
    }
}

