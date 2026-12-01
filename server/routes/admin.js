const express = require('express')
const router = express.Router()

const { query, run } = require('../database')
const { internalDatabaseError } = require("../middleware/routes")

// '/api/associates' (GET) -- get list of associates
router.get('/', async (request, response) => {
    try {
        const rows = await query('SELECT * FROM Associate ORDER BY associate_id ASC');
        response.json(rows);
    } catch (err) { internalDatabaseError(response, err) }
})

// TODO : '/api/associates/:id' (GET) -- get associate with specified ID

// TODO : '/api/associates' (POST) -- create/update associate

// TODO : '/api/associates' (DELETE) -- delete associate

module.exports = router