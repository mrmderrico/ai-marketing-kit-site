const http = require('http');
const fs = require('fs');
const port = process.env.PORT || 3000;
const server = http.createServer((req, res) => {
  const file = 'index.html';
  fs.readFile(file, (err, content) => {
    if (err) {
      res.writeHead(500);
      res.end('Error loading file');
    } else {
      res.writeHead(200, {'Content-Type': 'text/html'});
      res.end(content);
    }
  });
});
server.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
