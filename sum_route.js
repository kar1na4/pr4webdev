const http = require('http');
const { URL } = require('url');

const port = process.argv[2];

const server = http.createServer((req, res) => {
    const url = new URL(req.url, `http://localhost:${port}`);

    if (req.method === 'GET' && url.pathname === '/sum') {
        const a = parseFloat(url.searchParams.get('a'));
        const b = parseFloat(url.searchParams.get('b'));

        if (isNaN(a) || isNaN(b)) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Invalid numbers' }));
        } else {
            const result = { sum: a + b };

            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(result));
        }
    } else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Not Found');
    }
});

server.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});