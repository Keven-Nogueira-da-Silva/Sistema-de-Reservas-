// ============================================================
// App.jsx
// Componente raiz da aplicação. Configura o BrowserRouter,
// o layout principal com Sidebar e o sistema de notificações.
// ============================================================

import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Sidebar from './components/Sidebar';
import AppRoutes from './routes/AppRoutes';
import './styles/global.css';

export default function App() {
  return (
    <BrowserRouter>
      {/* Sistema de notificações toast */}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3500,
          style: {
            borderRadius: '10px',
            background: '#1A3A6B',
            color: '#fff',
            fontSize: '0.875rem',
            fontWeight: '500',
          },
          success: {
            iconTheme: {
              primary: '#F5C518',
              secondary: '#1A3A6B',
            },
          },
          error: {
            style: {
              background: '#DC3545',
            },
          },
        }}
      />

      {/* Layout principal */}
      <div className="app-layout">
        <Sidebar />
        <main className="main-content">
          <AppRoutes />
        </main>
      </div>
    </BrowserRouter>
  );
}
