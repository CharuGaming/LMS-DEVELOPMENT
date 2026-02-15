const express = require('express');
const { spawn } = require('child_process');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.static(__dirname));

let backendProcess = null;
let logs = [];

function addLog(message) {
    const timestamp = new Date().toLocaleTimeString();
    const logLine = `[${timestamp}] ${message}`;
    logs.push(logLine);
    if (logs.length > 200) logs.shift(); // Keep last 200 lines
    console.log(logLine);
}

// Start Backend
app.get('/start', (req, res) => {
    if (backendProcess) {
        return res.json({ status: 'already_running', message: 'Server is already running' });
    }

    addLog('🚀 Starting LMS Backend...');

    // Spawn the process
    backendProcess = spawn('npm', ['start'], {
        cwd: path.join(__dirname, 'lms-backend'),
        shell: true,
        env: { ...process.env, PORT: 5001 } // Explicitly set backend port
    });

    backendProcess.stdout.on('data', (data) => {
        addLog(data.toString().trim());
    });

    backendProcess.stderr.on('data', (data) => {
        addLog(`⚠️ ${data.toString().trim()}`);
    });

    backendProcess.on('close', (code) => {
        addLog(`🛑 Backend process exited with code ${code}`);
        backendProcess = null;
    });

    res.json({ status: 'started', message: 'Server starting...' });
});

// Stop Backend
app.get('/stop', (req, res) => {
    if (!backendProcess) {
        return res.json({ status: 'not_running', message: 'Server is not running' });
    }

    addLog('🛑 Stopping LMS Backend...');
    backendProcess.kill();
    // Force cleanup just in case
    backendProcess = null;

    res.json({ status: 'stopped', message: 'Server stopped' });
});

// Get Status
app.get('/status', (req, res) => {
    res.json({
        status: backendProcess ? 'running' : 'stopped',
        pid: backendProcess ? backendProcess.pid : null
    });
});

// Get Logs
app.get('/logs', (req, res) => {
    res.json({ logs });
});

app.listen(PORT, () => {
    console.log(`\n🎛️  LMS Dashboard running at http://localhost:${PORT}/dashboard.html`);
    console.log(`👉 Open this URL in your browser to manage the server.\n`);
});
