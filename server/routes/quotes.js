const express = require('express')
const router = express.Router()

const { query, run } = require('../database')
const { internalDatabaseError } = require("../middleware/routes")

// '/api/quotes' (GET) -- list all quotes
router.get('/', async (request, response) => {
    try {
        const rows = await query('SELECT * FROM Quotes ORDER BY creation_date DESC');
        response.json(rows);
    } catch (err) { internalDatabaseError(response, err) }
})

// '/api/quotes/:id' (GET) -- get specified quote by ID
router.get('/:id', async (request, response) => {
    try {
        const rows = await query('SELECT * FROM Quotes WHERE id = ?', [request.params.id]);
        if (rows.length === 0) return response.status(404).json({ error: 'Not found' });
        response.json(rows[0]);
    } catch (err) { internalDatabaseError(response, err) }
})

// '/api/associates/:id' (GET) -- get list of quotes by associate ID
router.get('/associate/:id', async (request, response) => {
    try {
        const rows = await query('SELECT * FROM Quotes WHERE associate_id = ?', [request.params.id]);
        response.json(rows);
    } catch (err) { internalDatabaseError(response, err) }
})

// TODO : '/api/associates/:id/:id' (GET) -- get specified quote by ID from associate by ID

// '/api/quotes' (POST) -- create a quote
router.post('/', async (request, response) => {
    try {
        const { associate_id, customer_id, contact_email, total_amount } = request.body;
        console.log(associate_id, customer_id, contact_email, total_amount);
        if (!associate_id || !customer_id || !contact_email || total_amount == null)
            return response.status(400).json({ error: 'New quote requires associate, customer, and contact email.' })

        const result = await run(
            'INSERT INTO Quotes (associate_id, customer_id, email, total_amount) VALUES (?, ?, ?, ?)',
            [ associate_id, customer_id, contact_email, total_amount ]
        );

        response.status(201).json({ id: result.insertId });

    } catch (err) { internalDatabaseError(response, err) }
})

// TODO : 'api/quotes' (DELETE) -- delete a quote

// TODO : '/api/quotes/list_items/' (GET) -- get all list items
router.get('/list_items/', async (_, response) => {
    try {
        const rows = await query('SELECT * FROM QuoteItems ORDER BY quote_item_id DESC');
        response.json(rows);
    } catch (err) { internalDatabaseError(response, err) }
})

// TODO : '/api/quotes/list_items/' (POST) -- create/update a list item
router.post('/list_items/', async (request, response) => {
    try {
        const { quote_id, item_name, item_cost } = request.body;
        if (!quote_id || !item_name || item_cost == null)
            return response.status(400).json({ error: 'New list item requires a quote ID, name, and cost.' })

        const result = await run(
            'INSERT INTO QuoteItems (quote_id, item_name, item_cost) VALUES (?, ?, ?)',
            [quote_id, item_name, item_cost]
        );

        response.status(201).json({ id: result.insertId });

    } catch (err) { internalDatabaseError(response, err) }
})


// TODO : '/api/quotes/:id/list_items/' (GET) -- get list items of a quote with a specified ID

// TODO : '/api/quotes/:id/list_items/:id' (GET) -- get specified list item with a specified ID from a quote with a specified ID


// TODO : '/api/quotes/:id/list_items/' (DELETE) -- delete a list item

module.exports = router