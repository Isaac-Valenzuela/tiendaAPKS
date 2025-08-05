import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from './main';
import './AppDetails.css';

function AppDetails() {
    const { id } = useParams();
    const [app, setApp] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchAppDetails = async () => {
            const { data, error } = await supabase
                .from('apps')
                .select('*')
                .eq('id', id)
                .single();

            if (error) console.error('Error fetching app details:', error);
            else setApp(data);
        };

        fetchAppDetails();
    }, [id]);

    if (!app) {
        return <p>Cargando detalles de la aplicación...</p>;
    }

    return (
        <div className="app-details-container">
            <h1>{app.name}</h1>
            <img src={app.icon_url} alt="App Icon" className="app-icon-large" />
            <p><strong>Descripción corta:</strong> {app.short_description}</p>
            <p><strong>Descripción:</strong> {app.description}</p>
            <p><strong>Categoría:</strong> {app.category}</p>
            <p><strong>Tipo:</strong> {app.type}</p>
            <p><strong>Correo de contacto:</strong> {app.email}</p>
            <div className="screenshots">
                <h3>Capturas de pantalla:</h3>
                {app.screenshots.map((url, index) => (
                    <img key={index} src={url} alt={`Screenshot ${index + 1}`} className="screenshot" />
                ))}
            </div>
            <a href={app.apk_url} target="_blank" rel="noopener noreferrer" className="btn-primary">
                Descargar APK
            </a>
            <button onClick={() => navigate('/')} className="btn-secondary">
                Regresar a la pantalla principal
            </button>
        </div>
    );
}

export default AppDetails;