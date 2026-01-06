import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonAvatar, IonImg, IonText, IonChip, IonIcon } from '@ionic/react';
import { mail, logoLinkedin, logoGithub, location } from 'ionicons/icons';
import './About.css';

const About: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>About Me</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen className="about-content">
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">About Me</IonTitle>
          </IonToolbar>
        </IonHeader>
        
        <div className="profile-section">
          <IonCard className="profile-card">
            <IonCardContent className="profile-content">
              <div className="profile-avatar">
                <IonAvatar>
                  <IonImg alt="Profile Picture" src="https://via.placeholder.com/150x150/4f46e5/ffffff?text=S" />
                </IonAvatar>
              </div>
              
              <div className="profile-info">
                <h1>G Lokesh</h1>
                <p className="title">Full Stack Web Developer</p>
                
                <div className="contact-chips">
                  <IonChip color="primary">
                    <IonIcon icon={location} />
                    <span>Location</span>
                  </IonChip>
                  <IonChip color="primary">
                    <IonIcon icon={mail} />
                    <span>Email</span>
                  </IonChip>
                </div>
                
                <div className="social-links">
                  <IonChip color="tertiary">
                    <IonIcon icon={logoGithub} />
                    <span>GitHub</span>
                  </IonChip>
                  <IonChip color="tertiary">
                    <IonIcon icon={logoLinkedin} />
                    <span>LinkedIn</span>
                  </IonChip>
                </div>
              </div>
            </IonCardContent>
          </IonCard>
        </div>

        <IonCard className="bio-card">
          <IonCardHeader>
            <IonCardTitle>About Me</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            <IonText>
              <p>
                I am a passionate Full Stack Web Developer with expertise in modern web technologies. 
                I specialize in creating responsive, user-friendly applications using cutting-edge frameworks 
                and technologies like React, Ionic, Node.js, and PostgreSQL.
              </p>
              <p>
                With a strong foundation in both frontend and backend development, I enjoy building 
                complete web solutions that deliver exceptional user experiences. I'm always eager 
                to learn new technologies and take on challenging projects that push the boundaries 
                of what's possible on the web.
              </p>
              <p>
                My portfolio showcases various projects that demonstrate my skills in creating 
                scalable, maintainable, and performant web applications. I believe in writing 
                clean, efficient code and following best practices in software development.
              </p>
            </IonText>
          </IonCardContent>
        </IonCard>

        <IonCard className="experience-card">
          <IonCardHeader>
            <IonCardTitle>What I Do</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            <div className="experience-grid">
              <div className="experience-item">
                <h3>Frontend Development</h3>
                <p>Creating responsive and interactive user interfaces using React, Ionic, HTML5, CSS3, and TypeScript.</p>
              </div>
              <div className="experience-item">
                <h3>Backend Development</h3>
                <p>Building robust server-side applications with Node.js, Express, and RESTful API design.</p>
              </div>
              <div className="experience-item">
                <h3>Database Management</h3>
                <p>Designing and managing databases using PostgreSQL with optimized queries and data structures.</p>
              </div>
              <div className="experience-item">
                <h3>Mobile Development</h3>
                <p>Cross-platform mobile app development using Ionic framework for iOS and Android.</p>
              </div>
            </div>
          </IonCardContent>
        </IonCard>
      </IonContent>
    </IonPage>
  );
};

export default About;
