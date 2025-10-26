import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import './Tab3.css';

const Tab3: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Information</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen className="ion-padding">
        <h2>About us.</h2>
        <p>
          Team 5 labwork 4 song app.
        </p>
        <p>
          <strong>Versio:</strong> 1.0.0
        </p>
        <p>
          <strong>Kehittäjä:</strong> Team 5
        </p>
        <p>
          <strong>Email that dont work:</strong>{' '}
          <a href="mailto:support@example.com">support@example.com</a>
        </p>
      </IonContent>
    </IonPage>
  );
};

export default Tab3;
