import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonButton
} from "@ionic/react";
import "./Homepage.css"; // ✅ updated file name

const Homepage: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Homepage</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen className="ion-padding">
        <h2>Welcome to the Song App 🎵</h2>
        <p>Find, create, and browse your favourite songs easily.</p>

        <IonCard>
          <IonCardHeader>
            <IonCardTitle>Song Lists</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            Create and explore curated song lists.
            <IonButton expand="block" color="primary" routerLink="/tabs/songs">
              Show Songs
            </IonButton>
          </IonCardContent>
        </IonCard>
      </IonContent>
    </IonPage>
  );
};

export default Homepage;
