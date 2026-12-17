import { Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import OnboardingPage from './pages/OnboardingPage';
import SignInPage from './pages/SignInPage';
import HomePage from './pages/HomePage';
import CartDrawer from './components/CartDrawer';

function App() {
  return (
    <AppProvider>
      <Routes>
        <Route path="/" element={<OnboardingPage />} />
        <Route path="/sign-in" element={<SignInPage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <CartDrawer />
    </AppProvider>
  );
}

export default App;
