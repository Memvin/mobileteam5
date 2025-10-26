import { Redirect, Route } from 'react-router-dom';
import { IonApp, IonRouterOutlet } from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import Tab1 from './pages/Homepage';
import Tab2 from './pages/Songs';
import Tab3 from './pages/About';
import Login from './pages/Login';
import Register from './pages/Register';

const App: React.FC = () => (
  <IonApp>
    <IonReactRouter>
      <IonRouterOutlet>
        <Route path="/login" component={Login} exact />
        <Route path="/register" component={Register} exact />
        <Route path="/tab1" component={Tab1} exact />
        <Route path="/tab2" component={Tab2} exact />
        <Route path="/tab3" component={Tab3} exact />
        <Redirect exact from="/" to="/login" />
      </IonRouterOutlet>
    </IonReactRouter>
  </IonApp>
);

export default App;
