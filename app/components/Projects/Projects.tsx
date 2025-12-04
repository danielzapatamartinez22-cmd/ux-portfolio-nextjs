import styles from './Projects.module.css';

const projects = [
  {
    category: 'E-commerce',
    title: 'Rediseño de App Móvil',
    description: 'Mejora de la experiencia de usuario y aumento de la conversión en un 20%.',
    role: 'UX/UI Lead',
    team: '5 personas',
    duration: '3 meses',
    link: '#',
    image: 'https://via.placeholder.com/400x300?text=Proyecto+1'
  },
  {
    category: 'Fintech',
    title: 'Plataforma de Inversiones',
    description: 'Diseño de una plataforma intuitiva para la gestión de carteras de inversión.',
    role: 'Product Designer',
    team: '8 personas',
    duration: '6 meses',
    link: '#',
    image: 'https://via.placeholder.com/400x300?text=Proyecto+2'
  },
  {
    category: 'Salud y Bienestar',
    title: 'App de Meditación',
    description: 'Creación de una experiencia relajante y personalizada para usuarios de iOS y Android.',
    role: 'UI Designer',
    team: '3 personas',
    duration: '4 meses',
    link: '#',
    image: 'https://via.placeholder.com/400x300?text=Proyecto+3'
  }
];

const Projects = () => {
  return (
    <section id="projects" className={styles.projects}>
      <h2 className={styles.title}>Proyectos Destacados</h2>
      <div className={styles.grid}>
        {projects.map((project, index) => (
          <div key={index} className={styles.card}>
            <img src={project.image} alt={project.title} className={styles.image} />
            <div className={styles.content}>
              <span className={styles.category}>{project.category}</span>
              <h3 className={styles.projectTitle}>{project.title}</h3>
              <p className={styles.description}>{project.description}</p>
              <div className={styles.details}>
                <div><strong>Rol:</strong> {project.role}</div>
                <div><strong>Equipo:</strong> {project.team}</div>
                <div><strong>Duración:</strong> {project.duration}</div>
              </div>
              <a href={project.link} className={styles.link}>Ver caso completo</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
