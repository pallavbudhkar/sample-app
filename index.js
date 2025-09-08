index.js
const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send(`Hello from sample-app! Timestamp: ${new Date().toISOString()}`);
});

app.get('/healthz', (req, res) => res.status(200).send('ok'));

app.listen(port, () => {
  console.log(`sample-app listening on port ${port}`);
});
package.json
{
  "name": "sample-app",
  "version": "1.0.0",
  "private": true,
  "main": "index.js",
  "scripts": {
    "start": "node index.js",
    "test": "node -e \"console.log('ok')\""
  },
  "dependencies": {
    "express": "^4.19.2"
  }
}
