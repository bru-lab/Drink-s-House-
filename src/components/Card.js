import { useFavorite } from '../context/useFavorites'
import styles from './Card.module.css'
import emptyfavorite from '../images/empty-favorite.svg'
import Favorite from '../images/favorite.svg'


const Card = ({id, title, cover, description}) => {

    const {favorite, addFavorite} = useFavorite()
    const isFavorite = favorite.some((fav) => fav.id === id)
    const icon = !isFavorite ? emptyfavorite : Favorite

    return (
        <div className={styles.container}>
            <h2>{title}</h2>
            <img className={styles.image} src={cover}></img>
            <p>{description}</p>
            <img 
                className={styles.icon} 
                src={icon}
                onClick={() => {
                    addFavorite({id, title, cover, description})
                }}
            />
        </div>
    )
}

export default Card

