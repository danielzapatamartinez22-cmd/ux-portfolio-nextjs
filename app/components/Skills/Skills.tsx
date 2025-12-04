import styles from './Skills.module.css';

const skills = {
  research: [
    'Investigación de usuarios',
    'Pruebas de usabilidad',
    'Análisis competitivo',
    'Mapas de empatía',
    'User personas',
  ],
  uxProduct: [
    'Arquitectura de información',
    'Flujos de usuario',
    'Wireframing',
    'Prototipado interactivo',
    'Design systems',
  ],
  uiTools: [
    'Figma',
    'Sketch',
    'Adobe XD',
    'InVision',
    'Zeplin',
  ]
};

const Skills = () => {
  return (
    <section className={styles.skills}>
      <h2 className={styles.title}>Habilidades</h2>
      <div className={styles.grid}>
        <div className={styles.column}>
          <h3 className={styles.subtitle}>Research</h3>
          <ul className={styles.list}>
            {skills.research.map((skill, index) => <li key={index}>{skill}</li>)}
          </ul>
        </div>
        <div className={styles.column}>
          <h3 className={styles.subtitle}>UX Product</h3>
          <ul className={styles.list}>
            {skills.uxProduct.map((skill, index) => <li key={index}>{skill}</li>)}
          </ul>
        </div>
        <div className={styles.column}>
          <h3 className={styles.subtitle}>UI Tools</h3>
          <ul className={styles.list}>
            {skills.uiTools.map((skill, index) => <li key={index}>{skill}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Skills;
