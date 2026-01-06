import { 
  IonContent, 
  IonHeader, 
  IonPage, 
  IonTitle, 
  IonToolbar, 
  IonCard, 
  IonCardContent, 
  IonCardHeader, 
  IonCardTitle, 
  IonButton, 
  IonIcon, 
  IonChip,
  IonImg,
  IonText
} from '@ionic/react';
import { openOutline, logoGithub, globe } from 'ionicons/icons';
import './Projects.css';

const Projects: React.FC = () => {
  const projects = [
    {
      id: 1,
      title: "TrashRadar",
      description: "A comprehensive waste management application built with modern web technologies. Features real-time tracking, user-friendly interface, and efficient waste disposal solutions.",
      image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800&q=80",
      url: "https://trashradar.vercel.app/",
      technologies: ["React", "Node.js", "PostgreSQL", "Vercel"],
      type: "Web Application",
      status: "Live"
    },
    {
      id: 2,
      title: "Car Spyne Platform",
      description: "An innovative automotive platform showcasing modern car management features. Built with cutting-edge technologies for optimal performance and user experience.",
      image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80",
      url: "https://new-car-spyne-gokb6tsmh-lokesh-g12321s-projects.vercel.app/",
      technologies: ["React", "TypeScript", "Node.js", "Vercel"],
      type: "Web Platform",
      status: "Live"
    }
  ];

  const handleProjectClick = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>My Projects</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen className="projects-content">
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">My Projects</IonTitle>
          </IonToolbar>
        </IonHeader>
        
        <div className="projects-intro">
          <IonText>
            <h2>Featured Work</h2>
            <p>Here are some of my recent projects that showcase my expertise in web development. Click on any project to visit the live application.</p>
          </IonText>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <IonCard 
              key={project.id} 
              className="project-card" 
              button={true}
              onClick={() => handleProjectClick(project.url)}
            >
              <div className="project-image-container">
                <IonImg 
                  alt={project.title}
                  src={project.image}
                  className="project-image"
                />
                <div className="project-overlay">
                  <IonIcon icon={openOutline} className="overlay-icon" />
                  <span className="overlay-text">Visit Live Site</span>
                </div>
              </div>
              
              <IonCardHeader>
                <div className="project-header">
                  <IonCardTitle>{project.title}</IonCardTitle>
                  <IonChip color="success" className="status-chip">
                    <IonIcon icon={globe} />
                    {project.status}
                  </IonChip>
                </div>
                <p className="project-type">{project.type}</p>
              </IonCardHeader>
              
              <IonCardContent>
                <IonText>
                  <p className="project-description">{project.description}</p>
                </IonText>
                
                <div className="tech-stack">
                  <h4>Technologies Used:</h4>
                  <div className="tech-chips">
                    {project.technologies.map((tech, index) => (
                      <IonChip key={index} color="primary" outline>
                        {tech}
                      </IonChip>
                    ))}
                  </div>
                </div>
                
                <div className="project-actions">
                  <IonButton 
                    fill="solid" 
                    color="primary"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleProjectClick(project.url);
                    }}
                  >
                    <IonIcon slot="start" icon={openOutline} />
                    Visit Live Site
                  </IonButton>
                </div>
              </IonCardContent>
            </IonCard>
          ))}
        </div>

        <IonCard className="more-projects-card">
          <IonCardHeader>
            <IonCardTitle>More Projects Coming Soon!</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            <IonText>
              <p>I'm constantly working on new projects and exploring innovative technologies. Stay tuned for more exciting web applications and solutions!</p>
            </IonText>
            <IonButton fill="outline" color="primary">
              <IonIcon slot="start" icon={logoGithub} />
              View GitHub Profile
            </IonButton>
          </IonCardContent>
        </IonCard>
      </IonContent>
    </IonPage>
  );
};

export default Projects;
