const express = require('express');
const cors = require('cors');
const fs = require('fs/promises');
const path = require('path');

const GEMS_FILE_PATH = path.join(__dirname, 'js', 'initialGems.json');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/gems', async (req, res) => {
    try {

        const data = await fs.readFile(GEMS_FILE_PATH, 'utf-8');
        const gems = JSON.parse(data);
        res.json(gems);

    } catch (error) {

        console.error(error);
        res.status(500).send('An error occurred on the server');

    }
});

app.delete('/api/gems/:id', async (req, res) => {
    try {
        const gemId = parseInt(req.params.id);

        const data = await fs.readFile(GEMS_FILE_PATH, 'utf-8');
        let gems = JSON.parse(data);

        const filteredGems = gems.filter(g => g.id !== gemId);

        await fs.writeFile(GEMS_FILE_PATH, JSON.stringify(filteredGems, null, 2));

        res.status(204).send();
    } catch (error) {
        console.error(error);
        res.status(500).send('Server error');
    }
});

app.post('/api/gems', async (req, res) => {
    try {
        const newGemData = req.body;

        const data = await fs.readFile(GEMS_FILE_PATH, 'utf-8');
        let gems = JSON.parse(data);

        const newId = gems.length > 0 ? Math.max(...gems.map(g => g.id)) + 1 : 1;

        const newGem = { id: newId, ...newGemData };

        gems.push(newGem);

        await fs.writeFile(GEMS_FILE_PATH, JSON.stringify(gems, null, 2));

        res.status(201).json(newGem);
    } catch (error) {
        console.error(error);
        res.status(500).send('Server error');
    }
});

app.put('/api/gems/:id', async (req, res) => {
    try {
        const gemId = parseInt(req.params.id, 10);
        const updatedData = req.body;

        const data = await fs.readFile(GEMS_FILE_PATH, 'utf-8');
        let gems = JSON.parse(data);

        const gemIndex = gems.findIndex(g => g.id === gemId);

        if (gemIndex === -1) {
            return res.status(404).send('Gem not found');
        }

        gems[gemIndex] = { id: gemId, ...updatedData };

        await fs.writeFile(GEMS_FILE_PATH, JSON.stringify(gems, null, 2));

        res.json(gems[gemIndex]);
    } catch (error) {
        console.error(error);
        res.status(500).send('Server error');
    }
});


const PORT = 3000;
app.listen(PORT, () => { console.log(`Server is running on http://localhost:${PORT}`) })