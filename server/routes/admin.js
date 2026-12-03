const express = require('express')
const router = express.Router()

const { query, run } = require('../database')
const { internalDatabaseError } = require("../middleware/routes")

const { hashPassword } = require('../passwords')

// '/api/associates' (GET) -- get list of associates
router.get('/', async (_, response) => {
    try {
        const rows = await query('SELECT associate_id, name, address, commission FROM Associate ORDER BY associate_id ASC');
        response.json(rows);
    } catch (err) { internalDatabaseError(response, err) }
})

// '/api/associates' (POST) -- create associate
router.post('/', async (request, response) => {
    try {
        const { name, password } = request.body;
        if (!name || !password)
            return response.status(400).json({ error: 'New associate requires username and password.' })

        const password_hash = await hashPassword(password)

        const result = await run(
            'INSERT INTO Associate (name, password_hash) VALUES (?, ?)',
            [name, password_hash]
        );

        response.status(201).json({ id: result.insertId });

    } catch (err) { internalDatabaseError(response, err) }
})

// '/api/associates' (PUT) -- update associate
router.put('/:id', async (request, response) => {
    try {
        const { name, address, password, commission } = request.body;

        if ( !name || !address || commission == null )
            return response.status(400).json({ error: 'Name, address, and commission amount are required to update associate.' })

        if (name.length > 100)
            return response.status(400).json({ error: 'Associate name must be less than 100 characters.' })
        
        if (address.length > 255)
            return response.status(400).json({ error: 'Associate address must be less than 255 characters.' })

        if (commission > 999999999999.99)
            return response.status(400).json({ error: 'Associate commission amount exceeded.' })

        const rows = await query('SELECT associate_id FROM Associate WHERE associate_id = ?', [request.params.id])
        const associate = rows[0]

        if (!associate)
            return response.status(404).json({ error: `Associate not found with ID ${request.params.id}` })

        if (password) {
            const passwordHash = await hashPassword(password)
            await run(
                'UPDATE Associate SET name = ?, address = ?, commission = ?, password_hash = ? WHERE associate_id = ?',
                [name, address, commission, passwordHash, request.params.id]
            )
        } else {
            await run(
                'UPDATE Associate SET name = ?, address = ?, commission = ? WHERE associate_id = ?',
                [name, address, commission, request.params.id]
            )
        }

        response.status(204).end()

    } catch (err) { internalDatabaseError(response, err) }
})

// '/api/associates' (DELETE) -- delete associate
router.delete('/:id', async (request, response) => {
    try {
        const result = await run( 'DELETE FROM Associate WHERE associate_id = ?', [request.params.id])
    
        if (result.affectedRows == 0)
            return response.status(404).json({ error: 'Associate not found.' })
    
        response.status(204).end()
    } catch (err) {
        // associate has linked quotes; delete them
        if (err.code === 'ER_ROW_IS_REFERENCED_2' || err.errno === 1451) {
            return response.status(409).json({ error: 'Associate has quotes and cannot be deleted.' })
        } else { internalDatabaseError(response, err) }
    }
})

// '/api/associates/:id' (GET) -- get associate with specified ID
router.get('/:id', async (request, response) => {
    try {
        const rows = await query('SELECT associate_id, name, address, commission FROM Associate WHERE associate_id = ?', [request.params.id]);
        response.json(rows);
    } catch (err) { internalDatabaseError(response, err) }
})



module.exports = router