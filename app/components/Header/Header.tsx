import Link from 'next/link';
import styles from './Header.module.css';

const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.logo}>Alex Design</div>
      <nav className={styles.nav}>
        <Link href="#projects">Proyectos</Link>
        <Link href="#about">Sobre mí</Link>
        <Link href="#contact">Contacto</Link>
      </nav>
    </header>
  );
};

export default Header;
