import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer id="contact" className={styles.footer}>
      <div className={styles.content}>
        <p>¿Interesado en colaborar? Contáctame.</p>
        <div className={styles.links}>
          <a href="mailto:alex@design.com">alex@design.com</a>
          <a href="#" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="#" target="_blank" rel="noopener noreferrer">Dribbble</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
