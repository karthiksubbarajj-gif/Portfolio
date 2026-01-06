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
  IonProgressBar,
  IonText,
  IonGrid,
  IonRow,
  IonCol,
  IonIcon,
  IonChip
} from '@ionic/react';
import { 
  logoReact, 
  logoNodejs, 
  logoJavascript, 
  logoHtml5, 
  logoCss3,
  server,
  saveOutline,
  phonePortraitOutline,
  construct
} from 'ionicons/icons';
import './Skills.css';

const Skills: React.FC = () => {
  const skillCategories = [
    {
      title: "Frontend Development",
      icon: logoReact,
      color: "primary",
      skills: [
        { name: "React", level: 90, description: "Advanced component-based development" },
        { name: "Ionic", level: 85, description: "Cross-platform mobile applications" },
        { name: "TypeScript", level: 80, description: "Type-safe JavaScript development" },
        { name: "HTML5", level: 95, description: "Semantic markup and modern standards" },
        { name: "CSS3", level: 90, description: "Advanced styling and animations" },
        { name: "JavaScript", level: 88, description: "ES6+ and modern JavaScript" }
      ]
    },
    {
      title: "Backend Development",
      icon: server,
      color: "secondary",
      skills: [
        { name: "Node.js", level: 85, description: "Server-side JavaScript runtime" },
        { name: "Express.js", level: 80, description: "Web application framework" },
        { name: "RESTful APIs", level: 85, description: "API design and implementation" },
        { name: "Authentication", level: 75, description: "JWT and OAuth implementation" }
      ]
    },
    {
      title: "Database Management",
      icon: saveOutline,
      color: "tertiary",
      skills: [
        { name: "PostgreSQL", level: 80, description: "Relational database management" },
        { name: "SQL", level: 85, description: "Complex queries and optimization" },
        { name: "Database Design", level: 75, description: "Schema design and normalization" }
      ]
    },
    {
      title: "Mobile Development",
      icon: phonePortraitOutline,
      color: "success",
      skills: [
        { name: "Ionic Framework", level: 85, description: "Hybrid mobile applications" },
        { name: "Capacitor", level: 75, description: "Native mobile functionality" },
        { name: "Responsive Design", level: 90, description: "Mobile-first development" }
      ]
    },
    {
      title: "Tools & Technologies",
      icon: construct,
      color: "warning",
      skills: [
        { name: "Git", level: 85, description: "Version control and collaboration" },
        { name: "Vercel", level: 80, description: "Deployment and hosting" },
        { name: "VS Code", level: 90, description: "Development environment" },
        { name: "npm/yarn", level: 85, description: "Package management" }
      ]
    }
  ];

  const getSkillColor = (level: number) => {
    if (level >= 85) return 'success';
    if (level >= 70) return 'warning';
    return 'medium';
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Skills & Expertise</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen className="skills-content">
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Skills & Expertise</IonTitle>
          </IonToolbar>
        </IonHeader>
        
        <div className="skills-intro">
          <IonText>
            <h2>Technical Proficiency</h2>
            <p>Here's an overview of my technical skills and expertise across various web development technologies and tools.</p>
          </IonText>
        </div>

        <IonGrid>
          <IonRow>
            {skillCategories.map((category, index) => (
              <IonCol key={index} size="12" sizeMd="6" sizeLg="4">
                <IonCard className="skill-category-card">
                  <IonCardHeader>
                    <div className="category-header">
                      <IonIcon icon={category.icon} className="category-icon" color={category.color} />
                      <IonCardTitle>{category.title}</IonCardTitle>
                    </div>
                  </IonCardHeader>
                  <IonCardContent>
                    <div className="skills-list">
                      {category.skills.map((skill, skillIndex) => (
                        <div key={skillIndex} className="skill-item">
                          <div className="skill-header">
                            <span className="skill-name">{skill.name}</span>
                            <IonChip color={getSkillColor(skill.level)} className="skill-level-chip">
                              {skill.level}%
                            </IonChip>
                          </div>
                          <IonProgressBar 
                            value={skill.level / 100} 
                            color={getSkillColor(skill.level)}
                            className="skill-progress"
                          />
                          <p className="skill-description">{skill.description}</p>
                        </div>
                      ))}
                    </div>
                  </IonCardContent>
                </IonCard>
              </IonCol>
            ))}
          </IonRow>
        </IonGrid>

        <IonCard className="experience-summary-card">
          <IonCardHeader>
            <IonCardTitle>Development Philosophy</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            <IonText>
              <p>
                I believe in writing clean, maintainable code that follows industry best practices. 
                My approach focuses on creating scalable solutions that are both performant and user-friendly.
              </p>
              <div className="philosophy-points">
                <div className="philosophy-item">
                  <h4>🎯 User-Centric Design</h4>
                  <p>Always prioritizing user experience and accessibility in every project.</p>
                </div>
                <div className="philosophy-item">
                  <h4>⚡ Performance Optimization</h4>
                  <p>Writing efficient code and optimizing applications for speed and reliability.</p>
                </div>
                <div className="philosophy-item">
                  <h4>🔄 Continuous Learning</h4>
                  <p>Staying updated with the latest technologies and industry trends.</p>
                </div>
                <div className="philosophy-item">
                  <h4>🤝 Collaboration</h4>
                  <p>Working effectively in teams and contributing to open-source projects.</p>
                </div>
              </div>
            </IonText>
          </IonCardContent>
        </IonCard>
      </IonContent>
    </IonPage>
  );
};

export default Skills;
