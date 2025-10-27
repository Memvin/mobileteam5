import { Redirect, Route } from 'react-router-dom';
import {
  IonApp,
  IonRouterOutlet,
  IonTabs,
  IonTabBar,
  IonTabButton,
  IonIcon,
  IonLabel
} from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { home, musicalNotes, informationCircle } from 'ionicons/icons';

import Homepage from './pages/Homepage';
import Songs from './pages/Songs';
import About from './pages/About';
import Login from './pages/Login';
import Register from './pages/Register';

const App: React.FC = () => (
  <IonApp>
    <IonReactRouter>
      <IonRouterOutlet id="main">

        {/* 🔐 Login and Register OUTSIDE Tabs */}
        <Route exact path="/login" component={Login} />
        <Route exact path="/register" component={Register} />

        {/* 🎵 Main Tabs Area */}
        <Route path="/tabs">
          <IonTabs>
            <IonRouterOutlet>
              <Route exact path="/tabs/homepage" component={Homepage} />
              <Route exact path="/tabs/songs" component={Songs} />
              <Route exact path="/tabs/about" component={About} />
              <Redirect exact from="/tabs" to="/tabs/homepage" />
            </IonRouterOutlet>

            <IonTabBar slot="bottom">
              <IonTabButton tab="homepage" href="/tabs/homepage">
                <IonIcon icon={home} />
                <IonLabel>Home</IonLabel>
              </IonTabButton>

              <IonTabButton tab="songs" href="/tabs/songs">
                <IonIcon icon={musicalNotes} />
                <IonLabel>Songs</IonLabel>
              </IonTabButton>

              <IonTabButton tab="about" href="/tabs/about">
                <IonIcon icon={informationCircle} />
                <IonLabel>About</IonLabel>
              </IonTabButton>
            </IonTabBar>
          </IonTabs>
        </Route>

        {/* 🚀 Default redirect */}
        <Redirect exact from="/" to="/login" />
      </IonRouterOutlet>
    </IonReactRouter>
  </IonApp>
);

export default App;
