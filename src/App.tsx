import React from 'react';
import { AuthProvider } from './contexts/AuthContext';
import RouterConfig from './routes';
import './App.css';

const App: React.FC = () => {
  return (
    <AuthProvider>
      <div className="App">
        <RouterConfig />
      </div>
    </AuthProvider>
  );
};

export default App;