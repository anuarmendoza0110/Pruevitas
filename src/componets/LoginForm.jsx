// src/components/LoginForm.jsx

import React, { useState } from 'react';
import axios from 'axios'; // Se asume que usas Axios para peticiones HTTP

function LoginForm() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // --- ROL DE REACT: RECOPILAR LA INFORMACIÓN DEL CLIENTE ---
    
    // 1. Obtener el User Agent del navegador
    const userAgent = navigator.userAgent; 
    
    // NOTA: La dirección IP será capturada automáticamente por el servidor 
    // al recibir la petición.

    try {
      const response = await axios.post('http://localhost:3000/login', {
        username,
        password,
        // 2. Incluir el User Agent en el cuerpo de la petición al servidor
        userAgent: userAgent 
      });

      if (response.data.isNewDevice) {
        alert("¡Alerta de seguridad! Nuevo dispositivo detectado. Revisa tu correo electrónico.");
        console.log(userAgent);
      }
      
      console.log("Login exitoso. Token:", response.data.token);
      // Aquí manejarías la redirección del usuario o el almacenamiento del token.

    } catch (err) {
      setError(err.response?.data?.message || 'Error de conexión.');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Iniciar Sesión</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      
      <input 
        type="text" 
        value={username} 
        onChange={(e) => setUsername(e.target.value)} 
        placeholder="Usuario"
      />
      <input 
        type="password" 
        value={password} 
        onChange={(e) => setPassword(e.target.value)} 
        placeholder="Contraseña"
      />
      <button type="submit">Entrar</button>
    </form>
  );
}

export default LoginForm;