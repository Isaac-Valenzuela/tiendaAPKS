import React, { useState } from 'react';
import { supabase } from './main';
import './Register.css';
import { useNavigate } from 'react-router-dom';

function Register() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        const { data: user, error: authError } = await supabase.auth.signUp({ email, password });

        if (authError) {
            setMessage('Error al registrar: ' + authError.message);
            return;
        }

        const { error: dbError } = await supabase.from('users').insert({
            id: user.user.id, // ID del usuario autenticado
            email: user.user.email, // Email del usuario autenticado
        });

        if (dbError) {
            setMessage('Error al guardar en la tabla users: ' + dbError.message);
        } else {
            setMessage('Registro exitoso. Revisa tu correo para confirmar.');
            setTimeout(() => navigate('/'), 3000); // Redirigir después de 3 segundos
        }
    };

    return (
        <div className="register-container">
            <h1 className="register-title">Crear Cuenta</h1>
            <form onSubmit={handleRegister} className="register-form">
                <div className="form-group">
                    <label htmlFor="email">Correo Electrónico</label>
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
                    <label htmlFor="password">Contraseña</label>
                    <input
                        id="password"
                        type="password"
                        placeholder="Ingresa tu contraseña"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>
                <button type="submit" className="btn-primary">Registrarse</button>
            </form>
            {message && <p className="message">{message}</p>}
        </div>
    );
}

export default Register;