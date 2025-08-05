import React, { useState } from 'react';
import { supabase } from './main';
import './Login.css';
import EmailIcon from '@mui/icons-material/Email';
import LockIcon from '@mui/icons-material/Lock';
import { useNavigate } from 'react-router-dom';

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        const { data: user, error: authError } = await supabase.auth.signInWithPassword({ email, password });

        if (authError) {
            setMessage('Error al iniciar sesión: ' + authError.message);
            return;
        }

        // Verificar si el usuario ya está en la tabla users
        const { data: existingUser, error: fetchError } = await supabase
            .from('users')
            .select('*')
            .eq('id', user.user.id)
            .single();

        if (fetchError && fetchError.code !== 'PGRST116') {
            setMessage('Error al verificar la tabla users: ' + fetchError.message);
            return;
        }

        // Si el usuario no existe, insertarlo
        if (!existingUser) {
            const { error: dbError } = await supabase.from('users').insert({
                id: user.user.id,
                email: user.user.email,
            });

            if (dbError) {
                setMessage('Error al guardar en la tabla users: ' + dbError.message);
                return;
            }
        }

        setMessage('Inicio de sesión exitoso.');
        navigate('/');
    };

    return (
        <div className="login-container">
            <h1 className="login-title">Iniciar Sesión</h1>
            <form onSubmit={handleLogin} className="login-form">
                <div className="form-group">
                    <label htmlFor="email">
                        <EmailIcon className="form-icon" />
                        Correo electrónico
                    </label>
                    <input
                        id="email"
                        type="email"
                        placeholder="Ingresa tu correo"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="password">
                        <LockIcon className="form-icon" />
                        Contraseña
                    </label>
                    <input
                        id="password"
                        type="password"
                        placeholder="Ingresa tu contraseña"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>
                <button type="submit" className="btn-primary">Iniciar Sesión</button>
            </form>
            {message && <p className="message">{message}</p>}
        </div>
    );
}

export default Login;