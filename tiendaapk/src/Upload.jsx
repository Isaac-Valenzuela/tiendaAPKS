import React, { useState } from 'react';
import { supabase } from './main';
import './Upload.css';
import { useNavigate } from 'react-router-dom';

function Upload() {
    const [type, setType] = useState('app');
    const [category, setCategory] = useState('');
    const [icon, setIcon] = useState(null);
    const [name, setName] = useState('');
    const [shortDescription, setShortDescription] = useState('');
    const [description, setDescription] = useState('');
    const [screenshots, setScreenshots] = useState([]);
    const [apkFile, setApkFile] = useState(null);
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const navigate = useNavigate();

    const handleUpload = async (e) => {
        e.preventDefault();

        if (!icon || !apkFile) {
            setMessage('Por favor selecciona un icono y un archivo APK.');
            return;
        }

        // Subir el icono
        const { data: iconData, error: iconError } = await supabase.storage
            .from('apks')
            .upload(`icons/${icon.name}`, icon);

        if (iconError) {
            setMessage('Error al subir el icono: ' + iconError.message);
            return;
        }

        const iconUrl = supabase.storage.from('apks').getPublicUrl(iconData.path).data.publicUrl;

        // Subir capturas de pantalla
        const screenshotUrls = [];
        for (const screenshot of screenshots) {
            const { data: screenshotData, error: screenshotError } = await supabase.storage
                .from('apks')
                .upload(`screenshots/${screenshot.name}`, screenshot);

            if (screenshotError) {
                setMessage('Error al subir una captura de pantalla: ' + screenshotError.message);
                return;
            }

            screenshotUrls.push(supabase.storage.from('apks').getPublicUrl(screenshotData.path).data.publicUrl);
        }

        // Subir el APK
        const { data: apkData, error: apkError } = await supabase.storage
            .from('apks')
            .upload(`apks/${apkFile.name}`, apkFile);

        if (apkError) {
            setMessage('Error al subir el archivo APK: ' + apkError.message);
            return;
        }

        const apkUrl = supabase.storage.from('apks').getPublicUrl(apkData.path).data.publicUrl;

        // Insertar en la base de datos
        const { error: dbError } = await supabase.from('apps').insert({
            type,
            category,
            icon_url: iconUrl,
            name,
            short_description: shortDescription,
            description,
            screenshots: screenshotUrls,
            apk_url: apkUrl,
            email,
        });

        if (dbError) {
            setMessage('Error al guardar los datos: ' + dbError.message);
        } else {
            setMessage('APK subido exitosamente.');
        }
    };

    return (
        <div className="upload-container">
            <h1 className="upload-title">Subir APK</h1>
            <form onSubmit={handleUpload} className="upload-form">
                <div className="form-group">
                    <label>Tipo</label>
                    <select value={type} onChange={(e) => setType(e.target.value)} required>
                        <option value="app">App</option>
                        <option value="game">Juego</option>
                    </select>
                </div>
                <div className="form-group">
                    <label>Categoría</label>
                    <select value={category} onChange={(e) => setCategory(e.target.value)} required>
                        <option value="">Selecciona una categoría</option>
                        <option value="productivity">Productividad</option>
                        <option value="education">Educación</option>
                        <option value="entertainment">Entretenimiento</option>
                        <option value="health">Salud</option>
                        <option value="finance">Finanzas</option>
                        <option value="sports">Deportes</option>
                    </select>
                </div>
                <div className="form-group">
                    <label>Icono (512x512px)</label>
                    <input
                        type="file"
                        accept="image/png, image/jpeg"
                        onChange={(e) => setIcon(e.target.files[0])}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Nombre de la aplicación</label>
                    <input
                        type="text"
                        placeholder="Nombre de la aplicación"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Descripción corta</label>
                    <textarea
                        placeholder="Descripción corta"
                        value={shortDescription}
                        onChange={(e) => setShortDescription(e.target.value)}
                        required
                    ></textarea>
                </div>
                <div className="form-group">
                    <label>Descripción</label>
                    <textarea
                        placeholder="Descripción detallada"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        required
                    ></textarea>
                </div>
                <div className="form-group">
                    <label>Capturas de pantalla</label>
                    <input
                        type="file"
                        accept="image/png, image/jpeg"
                        multiple
                        onChange={(e) => setScreenshots(Array.from(e.target.files))}
                    />
                </div>
                <div className="form-group">
                    <label>Archivo APK</label>
                    <input
                        type="file"
                        accept=".apk"
                        onChange={(e) => setApkFile(e.target.files[0])}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Correo electrónico</label>
                    <input
                        type="email"
                        placeholder="Correo electrónico"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>
                <button type="submit" className="btn-primary">Subir</button>
            </form>
            <button onClick={() => navigate('/')} className="btn-secondary">
                Regresar a la página principal
            </button>
            {message && <p className="message">{message}</p>}
        </div>
    );
}

export default Upload;