import styles from './Hero.module.css';

const Hero = () => {
  return (
    <section className={styles.hero}>
      <h1 className={styles.title}>UX/UI Designer Senior</h1>
      <p className={styles.description}>
        Más de 5 años de experiencia diseñando productos digitales que enamoran a los usuarios.
      </p>
      <button className={styles.cta}>Ver proyectos</button>
      <div className={styles.trustBar}>
        <div>
          <span className={styles.metric}>+10</span>
          <span className={styles.metricLabel}>Proyectos exitosos</span>
        </div>
        <div>
          <span className={styles.metric}>98%</span>
          <span className={styles.metricLabel}>Satisfacción cliente</span>
        </div>
        <div>
          <span className={styles.metric}>+50</span>
          <span className={styles.metricLabel}>Clientes felices</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
