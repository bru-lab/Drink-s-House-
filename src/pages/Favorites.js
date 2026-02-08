import Title from '../components/Title'
import Card from '../components/Card'
import { useFavorite } from '../context/useFavorites'
import styles from './Favorites.module.css'

const Favorites = () => {

    const {favorite} = useFavorite()

    return (
        <div className={styles.container}>
            <Title>
                My Favorites
            </Title>
            <section className={styles.favorites}>
                {favorite.map((fav) => {
                    return <Card {...fav} key={fav.id} />
                })}
            </section>
        </div>

    )
}

export default Favorites