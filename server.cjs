// server.js (Correr con Node)

const express = require('express');
const cors = require('cors'); // Para permitir peticiones desde React
const app = express();
const port = 3000;

// Configuración de Middlewares
app.use(cors()); 
app.use(express.json()); // Para leer el JSON que envía React

// --- SIMULACIÓN DE DATOS DE USUARIO Y DISPOSITIVOS ---

// Base de Datos de Usuarios (¡La contraseña debería estar hasheada!)
const USERS_DB = {
    'prueba': { 
        id: 101, 
        password: '123', 
        email: 'alerta@ejemplo.com' // Email real del usuario
    }
};

// Tabla para almacenar dispositivos conocidos (simulación)
// En producción, esto sería una tabla en PostgreSQL, MongoDB, etc.
const DEVICES_DB = []; 

// --- SERVICIO DE NOTIFICACIONES (SIMULADO) ---

const NotificacionService = {
    sendAlert: (email, deviceDetails) => {
        // En una aplicación real, aquí usarías SendGrid, Nodemailer o AWS SES.
        console.warn(`
            =================================================
            🚨 ALERTA DE SEGURIDAD ENVIADA a: ${email}
            Detectado NUEVO dispositivo:
            - IP: ${deviceDetails.ip}
            - User Agent: ${deviceDetails.userAgent.substring(0, 50)}...
            =================================================
        `);
    }
};

// --- LÓGICA CENTRAL DE DETECCIÓN ---

/**
 * Busca si el UserAgent y la IP están ya registrados para este usuario.
 */
function isKnownDevice(userId, ipActual, userAgentActual) {
    // Usamos find para buscar una coincidencia exacta en nuestra tabla
    const match = DEVICES_DB.find(device => 
        device.userId === userId && 
        device.userAgent === userAgentActual && 
        device.ipAddress === ipActual
    );
    // Retorna true si lo encontró, false si es nuevo.
    return !!match; 
}

// --- ENDPOINT DE LOGIN ---

app.post('/login', async (req, res) => {
    // 1. Recolección de datos
    const { username, password, userAgent } = req.body; // UserAgent viene de React
    const ipActual = req.ip || req.headers['x-forwarded-for'] || 'IP_DESCONOCIDA'; // IP del cliente
    
    // 2. Verificación de credenciales
    const user = USERS_DB[username];
    if (!user || user.password !== password) {
        return res.status(401).json({ message: 'Credenciales inválidas.' });
    }

    const userId = user.id;
    let isNewDevice = false;

    // 3. Detección de dispositivo
    if (!isKnownDevice(userId, ipActual, userAgent)) {
        isNewDevice = true;

        // a) Almacenar el nuevo dispositivo como 'conocido'
        DEVICES_DB.push({ userId, userAgent: userAgent, ipAddress: ipActual });
        
        // b) Enviar la alerta de seguridad (asíncrona)
        NotificacionService.sendAlert(user.email, { ip: ipActual, userAgent: userAgent });
    }
    
    // 4. Respuesta Final
    // En un sistema real, generarías un token JWT aquí.
    const token = `jwt_token_para_usuario_${userId}`; 
    
    res.json({ 
        message: 'Login exitoso', 
        token: token, 
        isNewDevice: isNewDevice // Enviamos el flag de vuelta a React
    });
});

// Inicializar el servidor
app.listen(port, () => {
    console.log(`Servidor de Login corriendo en http://localhost:${port}`);
    console.log('Ahora, corre tu aplicación React y prueba el login.');
});