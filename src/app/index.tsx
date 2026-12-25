import { AppProvider } from './provider';
import { LandingRoute } from './routes/landing';

export const App = () => (
  <AppProvider>
    <LandingRoute />
  </AppProvider>
);
