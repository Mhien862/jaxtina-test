import { useEffect } from 'react';
import { ConfigProvider } from 'antd';
import { AuthProvider } from './contexts/AuthContext';
import { ProgressProvider } from './contexts/ProgressContext';
import { AppRouter } from './routes/AppRouter';
import { theme } from './theme';
import { initializeFirebase } from './lib/firebase';

function App() {
  useEffect(() => {
    // Initialize Firebase on app mount
    try {
      initializeFirebase();
    } catch (error) {
      console.error('Firebase initialization error:', error);
    }
  }, []);

  return (
    <ConfigProvider theme={theme}>
      <AuthProvider>
        <ProgressProvider>
          <AppRouter />
        </ProgressProvider>
      </AuthProvider>
    </ConfigProvider>
  );
}

export default App;

