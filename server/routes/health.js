const express = require('express')
const { query } = require('../database')

const router = express.Router()

// '/api/health' (GET) -- returns a database health signal (true if alive; otherwise false)
router.get('/', async (request, response) => {
    try {
        await query('SELECT 1');
        response.json({ ok: true });
    } catch (err) {
        console.error(err);
        response.status(500).json({ ok: false });
    }
})

module.exports = router