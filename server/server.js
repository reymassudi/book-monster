require('dotenv').config();

const fs = require('fs');
const http = require('http');

if (!process.env.JWT_KEY) {
    console.error('JWT_KEY is not set. Copy .env.example to .env and fill it in.');
    process.exit(1);
}

// multer writes straight into these folders, so they have to exist first
['uploads/bookImages', 'uploads/profileImages'].forEach(dir =>
    fs.mkdirSync(dir, { recursive: true })
);

const app = require('./app');

const port = process.env.PORT || 3001;
const server = http.createServer(app);

server.listen(port, () => console.log(`API listening on http://localhost:${port}`));
