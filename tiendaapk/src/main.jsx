import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import './index.css';
import App from './App.jsx';
import Login from './Login';
import Register from './Register';
import Upload from './Upload';
import AppDetails from './AppDetails'; 
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://jjkjrgobqmmjmzfnneao.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Impqa2pyZ29icW1tam16Zm5uZWFvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ0MDc3MTAsImV4cCI6MjA2OTk4MzcxMH0.3hG0PNLvkOFqzj1WntiWGKfQ0MEoPBssfrFbrhPBh9k';
export const supabase = createClient(supabaseUrl, supabaseKey);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Router>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/upload" element={<Upload />} />
        <Route path="/app/:id" element={<AppDetails />} /> {/* Nueva ruta */}
        
      </Routes>
    </Router>
  </React.StrictMode>
);
