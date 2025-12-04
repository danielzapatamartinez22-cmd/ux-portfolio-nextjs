import styles from './About.module.css';

const methodologies = [
  'Design Thinking',
  'User-Centered Design',
  'Lean UX',
  'Agile Development',
  'Jobs-to-be-Done',
  'Atomic Design'
];

const About = () => {
  return (
    <section id="about" className={styles.about}>
      <div className={styles.content}>
        <h2 className={styles.title}>Sobre Mí</h2>
        <p className={styles.text}>
          Especializado en la creación de interfaces intuitivas y funcionales. Mi enfoque se centra en entender las necesidades del usuario para diseñar soluciones que no solo sean estéticamente agradables, sino también eficientes y memorables.
        </p>
        <h3 className={styles.subtitle}>Metodologías</h3>
        <ul className={styles.methodologies}>
          {methodologies.map((method, index) => (
            <li key={index}>{method}</li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default About;
