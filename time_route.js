const http = require('http');

const port = process.argv[2];

const server = http.createServer((req, res) => {
    if (req.method === 'GET' && req.url === '/time') {
        const data = { now: new Date().toISOString() };
        
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(data));
    } else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Not Found');
    }
});

server.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});