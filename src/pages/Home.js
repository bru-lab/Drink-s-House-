import styles from './Drinks.module.css'
import Title from "../components/Title"
import drinks from '../json/db.json'
import Card from '../components/Card'

const Home = () => {

    return (
       <div className={styles.container}>
            <Title>
                What do you like to drink?
            </Title>
            <section className={styles.drinks}>
                {drinks.map((drink) => {
                    return <Card {...drink} key={drink.id}/>
                })}
            </section>  
       </div>
    )
}

export default Home

