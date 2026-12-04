const { app, BrowserWindow, session, shell, Menu } = require('electron');
const http = require('http');
const fs = require('fs');
const path = require('path');

// Servidor mínimo (apenas ficheiros estáticos) dentro do próprio executável.
// Serve em 127.0.0.1 para que a câmara e os logins OAuth tenham origem válida.
const PORT = Number(process.env.FC_PORT || 31779);
const BASE = `http://127.0.0.1:${PORT}/`;

const FILES = {
    '/': ['index.html', 'text/html; charset=utf-8'],
    '/index.html': ['index.html', 'text/html; charset=utf-8'],
    '/peerjs.min.js': ['peerjs.min.js', 'application/javascript; charset=utf-8'],
    '/msal-browser.min.js': ['msal-browser.min.js', 'application/javascript; charset=utf-8'],
    '/sw.js': ['sw.js', 'application/javascript; charset=utf-8']
};

const server = http.createServer((req, res) => {
    let pathname = '/';
    try { pathname = new URL(req.url, BASE).pathname; } catch (err) { /* mantém '/' */ }
    const file = FILES[pathname];
    if (!file) {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        return res.end('Não encontrado');
    }
    fs.readFile(path.join(__dirname, file[0]), (err, data) => {
        if (err) {
            res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
            return res.end('Não encontrado');
        }
        res.writeHead(200, { 'Content-Type': file[1] });
        res.end(data);
    });
});
server.listen(PORT, '127.0.0.1');

app.whenReady().then(() => {
    session.defaultSession.setPermissionRequestHandler((webContents, permission, callback, details) => {
        const url = (details && details.requestingUrl) || '';
        if (permission === 'media') return callback(url.startsWith(BASE));
        if (permission === 'fullscreen' || permission === 'clipboard-read') return callback(true);
        return callback(false);
    });

    Menu.setApplicationMenu(null);

    const win = new BrowserWindow({
        width: 1280,
        height: 860,
        minWidth: 900,
        minHeight: 620,
        title: 'FilipeCams',
        backgroundColor: '#111111',
        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true
        }
    });

    win.webContents.setWindowOpenHandler(({ url }) => {
        if (/^https?:/i.test(url)) shell.openExternal(url);
        return { action: 'deny' };
    });

    win.loadURL(BASE);
});

app.on('window-all-closed', () => app.quit());
