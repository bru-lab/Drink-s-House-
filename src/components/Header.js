import styles from './Header.module.css'
import MenuItem from "./MenuItem"

const Header = () => {
    return (
        <header className={styles.container}>

            <div>DRINK'S HOUSE</div>

            <nav className={styles.menu}>
                <MenuItem url='/
                '>
                    Home
                </MenuItem>
               
                <MenuItem url='/favorites'>
                    Favorites
                </MenuItem>
            </nav>
        </header>
    )
}

export default Header