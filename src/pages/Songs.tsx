import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonList, IonItem, IonLabel } from '@ionic/react';
import './Tab2.css';

const songs = [
  { title: 'Imagine', artist: 'John Lennon' },
  { title: 'Bohemian Rhapsody', artist: 'Queen' },
  { title: 'Hallelujah', artist: 'Leonard Cohen' },
  { title: 'Shape of You', artist: 'Ed Sheeran' },
];

const Tab2: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>songs</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen className="ion-padding">
        <IonList>
          {songs.map((song, index) => (
            <IonItem key={index}>
              <IonLabel>
                <h2>{song.title}</h2>
                <p>{song.artist}</p>
              </IonLabel>
            </IonItem>
          ))}
        </IonList>
      </IonContent>
    </IonPage>
  );
};

export default Tab2;
