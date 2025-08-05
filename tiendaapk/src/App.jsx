import React, { useEffect, useState } from 'react';
import { supabase } from './main';
import './App.css';
import { useNavigate } from 'react-router-dom';
import UploadIcon from '@mui/icons-material/Upload';
import LogoutIcon from '@mui/icons-material/Logout';
import LoginIcon from '@mui/icons-material/Login';
import PersonAddIcon from '@mui/icons-material/PersonAdd';

function App() {
  const [user, setUser] = useState(null);
  const [apps, setApps] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setUser(session?.user || null);
    };

    const fetchApps = async () => {
      const { data, error } = await supabase.from('apps').select('id, name, short_description, icon_url, email, apk_url');
      if (error) console.error('Error fetching apps:', error);
      else setApps(data);
    };

    fetchUser();
    fetchApps();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  return (
    <div className="app-container">
      <header className="header">
        <div className="header-content">
          <h1 className="app-title">Tienda APKS AndeTech</h1>
          {user ? (
            <div className="user-actions">
              <span className="welcome-message">Bienvenido, {user.email}</span>
              <button onClick={() => navigate('/upload')} className="btn-primary">
                <UploadIcon /> Subir APK
              </button>
              <button onClick={handleLogout} className="btn-secondary">
                <LogoutIcon /> Cerrar Sesión
              </button>
            </div>
          ) : (
            <div className="auth-buttons">
              <button onClick={() => navigate('/login')} className="btn btn-primary">
                <LoginIcon /> Login
              </button>
              <button onClick={() => navigate('/register')} className="btn btn-secondary">
                <PersonAddIcon /> Registro
              </button>
            </div>
          )}
        </div>
      </header>
      <main className="main-content">
        {apps.length > 0 ? (
          <div className="apps-grid">
            {apps.map((app) => (
              <div key={app.id} className="app-card">
                <img src={app.icon_url} alt="App Icon" className="app-icon" />
                <h2 className="app-name">{app.name}</h2>
                <p className="app-description">{app.short_description}</p>
                <p className="app-email">Contacto: {app.email}</p>
                <button onClick={() => navigate(`/app/${app.id}`)} className="btn-secondary">
                  Ver más
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="no-apps-message">No hay aplicaciones disponibles.</p>
        )}
      </main>
    </div>
  );
}

export default App;