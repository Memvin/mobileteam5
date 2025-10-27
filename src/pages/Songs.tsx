import { useEffect, useState } from "react";
import {
  IonPage,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonContent,
  IonList,
  IonItem,
  IonLabel,
  IonSpinner,
  IonText,
} from "@ionic/react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import "./Songs.css";

interface Song {
  id: string;
  title: string;
  artist: string;
  year?: number;
}

const Songs: React.FC = () => {
  const [songs, setSongs] = useState<Song[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchSongs = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "song-list"));
      const songList = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Song[];
      setSongs(songList);
    } catch (err: any) {
      console.error("Error fetching songs:", err);
      setError("Failed to load songs.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSongs();
  }, []);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Songs</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen className="ion-padding">
        {loading ? (
          <div style={{ textAlign: "center", marginTop: "20px" }}>
            <IonSpinner name="dots" />
            <p>Loading songs...</p>
          </div>
        ) : error ? (
          <IonText color="danger">
            <p>{error}</p>
          </IonText>
        ) : (
          <IonList>
            {songs.map((song) => (
              <IonItem key={song.id}>
                <IonLabel>
                  <h2>{song.title}</h2>
                  <p>
                    {song.artist}
                    {song.year && ` (${song.year})`}
                  </p>
                </IonLabel>
              </IonItem>
            ))}
          </IonList>
        )}

        {!loading && songs.length === 0 && (
          <IonText color="medium">
            <p>No songs found.</p>
          </IonText>
        )}
      </IonContent>
    </IonPage>
  );
};

export default Songs;
