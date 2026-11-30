const express = require('express')
const { query } = require('../database')

const router = express.Router()

// '/api/quotes' (GET) -- list all quotes
router.get('/', async (request, response) => {
    try {
        const rows = await query('SELECT * FROM quotes ORDER BY id DESC');
        response.json(rows);
    } catch (err) {
        console.error(err);
        response.status(500).json({ error: 'Database error' });
    }
})

// '/api/quotes/:id' (GET) -- get specified quote by ID
router.get('/:id', async (request, response) => {
    try {
        const rows = await query('SELECT * FROM quotes WHERE id = ?', [request.params.id]);
        if (rows.length === 0) return response.status(404).json({ error: 'Not found' });
        response.json(rows[0]);
    } catch (err) {
        console.error(err);
        response.status(500).json({ error: 'Database error' });
    }
})

// '/api/quotes/:id' (GET) -- get specified quote by ID
router.get('/associate/:id', async (request, response) => {
    try {
        const rows = await query('SELECT * FROM quotes WHERE associate_id = ?', [request.params.id]);
        if (rows.length === 0) return response.status(404).json({ error: 'Not found' });
        response.json(rows);
    } catch (err) {
        console.error(err);
        response.status(500).json({ error: 'Database error' });
    }
})

// '/api/quotes' (POST) -- create a quote
router.post('/', async (request, response) => {
    try {
        response.ok = true;

        const { customer, total } = request.body;
        if (!customer || total == null) 
            return response.status(400).json({ error: 'customer and total are required' });
        
        const result = await run(
            'INSERT INTO quotes (customer, total) VALUES (?, ?)',
            [customer, total]
        );

        reponse.status(201).json({ id: result.insertId });
    } catch (err) {
        console.error(err);
        response.status(500).json({ error: 'Database error' });
    }
})

// TODO : 'api/quotes' (DELETE) -- delete a quote



module.exports = router