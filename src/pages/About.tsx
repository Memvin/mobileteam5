import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from "@ionic/react";
import "./About.css"; // ✅ rename the CSS import

const About: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Information</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen className="ion-padding">
        <h2>About us</h2>
        <p>Team 5 labwork 4 song app.</p>
        <p>
          <strong>Version:</strong> 1.0.0
        </p>
        <p>
          <strong>Developer:</strong> Team 5
        </p>
        <p>
          <strong>Email (not working):</strong>{" "}
          <a href="mailto:support@example.com">support@example.com</a>
        </p>
      </IonContent>
    </IonPage>
  );
};

export default About;
