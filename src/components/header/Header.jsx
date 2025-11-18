import UserMenu from "./UserMenu/UserMenu";
import styles from './Header.module.css';

function Header() {
    return (
        <header className={styles.header}>
            <h1 className={styles.headline}>Kanban Board</h1>
            <UserMenu />
        </header>
    )
}

export default Header;