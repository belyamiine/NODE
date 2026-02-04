const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {
const url = req.url;
switch (url) {
    case '/':
        fs.readFile('index.html', 'utf-8', (err, data) => {
            if (err) {
                res.writeHead(500);
                res.end('Erreur serveur');
            } else {
                res.writeHead(200, {'Content-Type': 'text/html'});
                res.end(data);
            }
        });
        break;
    case '/about':
        fs.readFile('about.html', 'utf-8', (err, data) => {
            if (err) {
                res.writeHead(500);
                res.end('Erreur Serveur');
            } else {
                res.writeHead(200, {'Content-Type': 'text/html'});
                res.end(data);
            }
        });
        break;
    case '/contact-me':
        fs.readFile('contact-me.html', 'utf-8', (err, data) => {
            if (err) {
                res.writeHead(500);
                res.end('Erreur Serveur');
            } else {
                res.writeHead(200, {'Content-Type': 'text/html'});
                res.end(data);
            }
        });
        break;
    default:
        fs.readFile('404.html', 'utf-8', (err, data) => {
            if (err) {
                res.writeHead(500);
                res.end('Erreur Serveur');
            } else {
                res.writeHead(404, {'Content-Type': 'text/html'});
                res.end(data);
            }
        });
   }
});

server.listen(8080, () => {
    console.log('Serveur demarré sur http://localhost:8080');
});