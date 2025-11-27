const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(cors()); // Allows frontend to access API
app.use(express.json());

// Serve notices from JSON file
app.get('/api/notices', (req, res) => {
  const filePath = path.join(__dirname, 'notices.json');
  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      return res.status(500).json({ error: "Failed to read notices" });
    }
    res.json(JSON.parse(data));
  });
});

app.listen(PORT,'0.0.0.0', () => {
  console.log(`ISMT API running at http://localhost:${PORT}`);
});