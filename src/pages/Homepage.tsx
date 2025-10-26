import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonButton } from '@ionic/react';
import './Tab1.css';

const Tab1: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Homepage</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen className="ion-padding">
        <h2>This is app about songs?</h2>
        <p>
          Find songs easilly with this app.
        </p>

        <IonCard>
          <IonCardHeader>
            <IonCardTitle>find song lists</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            create and find song lists
            <IonButton expand="block" color="primary" routerLink="/tab2">
              show songs
            </IonButton>
          </IonCardContent>
        </IonCard>
      </IonContent>
    </IonPage>
  );
};

export default Tab1;
