const express = require('express')
const { query, run } = require('../database')

const router = express.Router()

// '/api/quotes' (GET) -- list all quotes
router.get('/', async (request, response) => {
    try {
        const rows = await query('SELECT * FROM quotes ORDER BY creation_date DESC');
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

// '/api/associates/:id' (GET) -- get list of quotes by associate ID
router.get('/associate/:id', async (request, response) => {
    try {
        const rows = await query('SELECT * FROM quotes WHERE associate_id = ?', [request.params.id]);
        response.json(rows);
    } catch (err) {
        console.error(err);
        response.status(500).json({ error: 'Database error' });
    }
})

// TODO : '/api/associates/:id/:id' (GET) -- get specified quote by ID from associate by ID

// '/api/quotes' (POST) -- create a quote
router.post('/', async (request, response) => {
    try {
        const { associate_id, customer_id, contact_email, total_amount } = request.body;
        if (!associate_id || !customer_id || !contact_email || total_amount == null)
            return response.status(400).json({ error: 'New quote requires associate, customer, and contact email.' })

        const result = await run(
            'INSERT INTO quotes (associate_id, customer_id, email, total_amount) VALUES (?, ?, ?, ?)',
            [ associate_id, customer_id, contact_email, total_amount ]
        );

        response.status(201).json({ id: result.insertId });
        console.log(result.insertId);
    } catch (err) {
        console.error(err);
        response.status(500).json({ error: 'An internal database error occured.' });
    }
})

// TODO : 'api/quotes' (DELETE) -- delete a quote

// TODO : '/api/quotes/:id/list_items/' (GET) -- get list items of a quote with a specified ID

// TODO : '/api/quotes/:id/list_items/:id' (GET) -- get specified list item with a specified ID from a quote with a specified ID

// TODO : '/api/quotes/:id/list_items/' (POST) -- create/update a list item

// TODO : '/api/quotes/:id/list_items/' (DELETE) -- delete a list item

module.exports = router