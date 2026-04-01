const http = require('http');
const { URL } = require('url');

const port = process.argv[2];

const server = http.createServer((req, res) => {
    const url = new URL(req.url, `http://localhost:${port}`);

    if (req.method === 'GET' && url.pathname === '/echo') {
        const msg = url.searchParams.get('msg') || '';

        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end(msg);
    } else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Not Found');
    }
});

server.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});