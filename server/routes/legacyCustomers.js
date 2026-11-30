const express = require('express')
const { legacyQuery } = require('../legacyDatabase')

const router = express.Router()

/* '/api/legacy/customers' (GET) -- list all available customers
    'query.search' searches for name of customer; otherwise returns all customers */
router.get('/', async (request, response) => {
    try {
        const search = (request.query.search || '').trim();
        
        let customers;
        if (search) {
            customers = await legacyQuery(
                'SELECT id, name, city, street, contact FROM customers WHERE name LIKE ? OR CAST(id AS CHAR) = ? ORDER BY name LIMIT 50',
                [`%${search}%`, search]
            );
        } else {
            customers = await legacyQuery(
                'SELECT id, name, city, street, contact FROM customers ORDER BY name'
            );
        }

        response.json(customers);
    } catch (err) {
        console.error(err);
        response.status(500).json({ error: 'Legacy Customer Database error: could not retrieve customers'});
    }
})

// Legacy DB: get 1 customer by ID
router.get('/api/legacy/customers/:id', async (request, response) => {
    try {
        const customers = await legacyQuery(
            'SELECT id, name, city, street, contact FROM customers WHERE id = ?',
            [request.params.id]
        );

        if (customers.length === 0) {
            return response.status(404).json({ error: 'Customer not found' });
        }

        response.json(customers[0]);
    } catch (err) {
        console.error('Error looking up customer: ', err);
        response.status(500).json({ error: 'Legacy Customer Database error: could not retrieve customer'});
    }
});

module.exports = router