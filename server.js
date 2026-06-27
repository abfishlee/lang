const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 9002;

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// API endpoint to get lessons
app.get('/api/lessons', (req, res) => {
    try {
        // We will start by serving just the first lesson (Tenses)
        // Later we can loop through the data directory and send all files
        const dataDir = path.join(__dirname, 'data');
        let allLessons = [];
        
        const files = fs.readdirSync(dataDir).sort();
        files.forEach(file => {
            if(file.endsWith('.json')) {
                const filePath = path.join(dataDir, file);
                const fileData = fs.readFileSync(filePath, 'utf8');
                const parsed = JSON.parse(fileData);
                allLessons = allLessons.concat(parsed);
            }
        });
        
        res.json(allLessons);
    } catch (err) {
        console.error("Error reading lesson data:", err);
        res.status(500).json({ error: "Failed to load lessons" });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
    console.log('You can now learn Grammar in Use directly from your web browser!');
});
