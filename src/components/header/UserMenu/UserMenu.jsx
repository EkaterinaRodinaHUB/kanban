import { useState } from "react";
import styles from './UserMenu.module.css';
import userAvatar from './svg/user-avatar.svg';
import arrow from './svg/arrow-down.svg';

function UserMenu() {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
        setIsOpen(prev => !prev);
    };

    return (
        <div className={styles.wrapper}>
            <button className={styles.button} onClick={toggleMenu}>
                <img src={userAvatar} alt='User Avatar' className={styles.avatar} />
                <img src={arrow} alt='arrow' className={`${styles.arrow} ${isOpen ? styles.open : ''}`} />
            </button>
            {isOpen && (
                <ul className={styles.menu}>
                    <li className={styles.menuItem}>Profile</li>
                    <li className={styles.menuItem}>Log Out</li>
                </ul>
            )}
        </div>
    )
}

export default UserMenu;