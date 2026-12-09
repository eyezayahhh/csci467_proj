const express = require('express')
const router = express.Router()

const crypto = require('crypto');

const { query, run } = require('../database')
const { internalDatabaseError } = require("../middleware/routes")

// ===== LIST ITEMS ===== //

// '/api/quotes/list_items' (GET) -- get all list items
router.get('/list_items', async (_, response) => {
    try {
        const rows = await query('SELECT * FROM QuoteItems ORDER BY item_id DESC');
        response.json(rows);
    } catch (err) { internalDatabaseError(response, err) }
})

// '/api/quotes/list_items/:id' (GET) -- get list item by ID
router.get('/list_items/:id', async (request, response) => {
    try {
        const rows = await query('SELECT * FROM QuoteItems WHERE item_id = ?', [request.params.id]);
        response.json(rows);
    } catch (err) { internalDatabaseError(response, err) }
})

// '/api/quotes/:id/list_items' (GET) -- get list items of quote by ID
router.get('/:id/list_items', async (request, response) => {
    try {
        const rows = await query('SELECT * FROM QuoteItems WHERE quote_id = ?', [request.params.id]);
        response.json(rows);
    } catch (err) { internalDatabaseError(response, err) }
})

// '/api/quotes/list_items' (POST) -- create a list item
router.post('/list_items', async (request, response) => {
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

// '/api/quotes/list_items/:id' (DELETE) -- delete a list item by ID
router.delete('/list_items/:id', async (request, response) => {
    const item_id = request.params.id

    try {
        const result = await run( 'DELETE FROM QuoteItems WHERE item_id = ?', [item_id])
    
        if (result.affectedRows == 0)
            return response.status(404).json({ error: 'Quote item not found.' })
    
        response.status(204).end()
    } catch (err) { internalDatabaseError(response, err) }
})

// '/api/quotes/:id/list_items' (DELETE) -- delete all list item from a quote by ID
router.delete('/:id/list_items', async (request, response) => {
    const quote_id = request.params.id

    try {
        const result = await run( 'DELETE FROM QuoteItems WHERE quote_id = ?', [quote_id])
    
        if (result.affectedRows == 0)
            return response.status(404).json({ error: 'Quote item not found.' })
    
        response.status(204).end()
    } catch (err) { internalDatabaseError(response, err) }
})


// ===== SECRET NOTES ===== //

// '/api/quotes/secret_notes' (GET) -- get all secret notes
router.get('/secret_notes', async (_, response) => {
    try {
        const rows = await query('SELECT * FROM QuoteNotes ORDER BY quote_id ASC');
        response.json(rows);
    } catch(err) { internalDatabaseError(response, err) }
})

// '/api/quotes/secret_notes/:id' (GET) -- get secret note by ID
router.get('/secret_notes/:id', async (request, response) => {
    try {
        const rows = await query('SELECT * FROM QuoteNotes WHERE note_id = ?', [request.params.id]);
        response.json(rows);
    } catch(err) { internalDatabaseError(response, err) }
})

// '/api/quotes/:id/secret_notes' (GET) -- get list of secret notes for quote by ID
router.get('/:id/secret_notes', async (request, response) => {
    try {
        const rows = await query('SELECT * FROM QuoteNotes WHERE quote_id = ?', [request.params.id]);
        response.json(rows);
    } catch(err) { internalDatabaseError(response, err) }
})

// '/api/quotes/secret_notes' (POST) -- add secret note
router.post('/secret_notes', async (request, response) => {
    try {
        const { quote_id, note } = request.body;
        if (!quote_id || !note) 
            return response.status(400).json({ error: 'New secret note requires a quote ID and a message.'})

        const result = await run(
            'INSERT INTO QuoteNotes (quote_id, note) VALUES (?, ?)',
            [quote_id, note]
        );

        response.status(201).json({ id: result.insertId });

    } catch (err) { internalDatabaseError(response, err) }
})

// '/api/quotes/secret_notes/:id' (DELETE) -- remove secret note by ID
router.delete('/secret_notes/:id', async (request, response) => {
    const note_id = request.params.id

    try {
        const result = await run( 'DELETE FROM QuoteNotes WHERE note_id = ?', [note_id])
    
        if (result.affectedRows == 0)
            return response.status(404).json({ error: 'Quote note not found.' })
    
        response.status(204).end()
    } catch (err) { internalDatabaseError(response, err) }
})

// '/api/quotes/:id/secret_notes' (DELETE) -- remove all secret notes from a quote by ID
router.delete('/:id/secret_notes', async (request, response) => {
    const quote_id = request.params.id

    try {
        const result = await run( 'DELETE FROM QuoteNotes WHERE quote_id = ?', [quote_id])
    
        if (result.affectedRows == 0)
            return response.status(404).json({ error: 'Quote not found.' })
    
        response.status(204).end()
    } catch (err) { internalDatabaseError(response, err) }
})

// ===== QUOTES ===== //

// '/api/quotes' (GET) -- list all quotes
router.get('/', async (_, response) => {
    try {
        const rows = await query('SELECT * FROM Quotes ORDER BY creation_date DESC');
        response.json(rows);
    } catch (err) { internalDatabaseError(response, err) }
})

// '/api/quotes/:id' (GET) -- get specified quote by ID
router.get('/:id', async (request, response) => {
    try {
        const rows = await query('SELECT * FROM Quotes WHERE quote_id = ?', [request.params.id]);
        if (rows.length === 0) return response.status(404).json({ error: 'Not found' });
        response.json(rows[0]);
    } catch (err) { internalDatabaseError(response, err) }
})

// '/api/quotes/associates/:id' (GET) -- get list of quotes by associate ID
router.get('/associate/:id', async (request, response) => {
    try {
        const rows = await query('SELECT * FROM Quotes WHERE associate_id = ?', [request.params.id]);
        response.json(rows);
    } catch (err) { internalDatabaseError(response, err) }
})

// '/api/quotes' (POST) -- create a quote
router.post('/', async (request, response) => {
    try {
        const { associate_id, customer_id, contact_email, total_amount, status } = request.body;
        console.log(associate_id, customer_id, contact_email, total_amount, status)
        
        if (!associate_id || !customer_id || !contact_email || total_amount == null)
            return response.status(400).json({ error: 'New quote requires associate, customer, and contact email.' })

        let result;
        if (status === undefined) {
            result = await run(
                'INSERT INTO Quotes (associate_id, customer_id, email, total_amount) VALUES (?, ?, ?, ?)',
                [ associate_id, customer_id, contact_email, total_amount ]
            );
        } else {
            result = await run (
                'INSERT INTO Quotes (associate_id, customer_id, email, total_amount, status) VALUES (?, ?, ?, ?, ?)',
                [ associate_id, customer_id, contact_email, total_amount, status ]
            ) 
        }


        response.status(201).json({ id: result.insertId });

    } catch (err) { internalDatabaseError(response, err) }
})

// '/api/quotes/:id' (PUT) -- update a quote
router.put('/:id', async (request, response) => {
    try {
        const { contact_email, total_amount, items, notes, status } = request.body;

        console.log(contact_email, total_amount)
        
        if ( !contact_email || total_amount == null ) // required fields not filled
            return response.status(400).json({ error: 'Contact email and total amount are required to update quote.' })

        const rows = await query('SELECT * FROM Quotes WHERE quote_id = ?', [request.params.id])
        const quote = rows[0]

        if (!quote) // quote not found
            return response.status(404).json({ error: `Quote not found with ID ${request.params.id}`})

        for (const item of items) {
            if (!item.item_name || item.item_name.length > 255)
                return response.status(400).json({ error: 'All items must have a name below 255 characters.' })

            if (!item.item_cost || item.item_cost >= 999999999.99)
                return response.status(400).json({ error: 'All items must have a value below 999,999,999.99.' })
        }

        for (const note of notes) {
            if (!note.note || note.note.length > 1000)
                return response.status(400).json({ error: 'All notes must be at least below 1000 characters.'})
        }

        const quote_id = request.params.id;

        // update quote
        if (status !== undefined) {
            await run(
                'UPDATE Quotes SET email = ?, total_amount = ?, status = ? WHERE quote_id = ?',
                [contact_email, total_amount, status, quote_id]
            )
        } else {
            await run(
                'UPDATE Quotes SET email = ?, total_amount = ? WHERE quote_id = ?',
                [contact_email, total_amount, quote_id]
            )
        }

        // update list items
        await run('DELETE FROM QuoteItems WHERE quote_id = ?', [quote_id] ) 

        for (const item of items) {
            await run(
                'INSERT INTO QuoteItems (quote_id, item_name, item_cost) VALUES (?, ?, ?)',
                [quote_id, item.item_name, item.item_cost]
            );
        }
        
        // update secret notes
        await run('DELETE FROM QuoteNotes WHERE quote_id = ?', [quote_id]) 
        
        for (const note of notes) {
            await run(
                'INSERT INTO QuoteNotes (quote_id, note) VALUES (?, ?)',
                [quote_id, note.note]
            );
        }

        response.status(204).end()

    } catch (err) { internalDatabaseError(response, err) }
})


// 'api/quotes/:id' (DELETE) -- delete a quote
router.delete('/:id', async (request, response) => {
    const quote_id = request.params.id

    try {
        const result = await run( 'DELETE FROM Quotes WHERE quote_id = ?', [quote_id])
    
        if (result.affectedRows == 0)
            return response.status(404).json({ error: 'Quote not found.' })
    
        response.status(204).end()
    } catch (err) {internalDatabaseError(response, err) }
})

// 'api/quotes/associate/:id' (DELETE) -- delete all quotes linked to an associate
router.delete('/associate/:id', async (request, response) => {
    try {
        const result = await run( 'DELETE FROM Quotes WHERE associate_id = ?', [request.params.id])
    
        if (result.affectedRows == 0)
            return response.status(404).json({ error: 'Associate not found.' })
    
        response.status(204).end()
    } catch (err) {
        // associate has linked quotes; delete them
        if (err.code === 'ER_ROW_IS_REFERENCED_2' || err.errno === 1451) {
            await fetch(`/api/quotes/${quote_id}`, { method: 'DELETE' })
            
        } else { internalDatabaseError(response, err) }
    }
})

async function processOrder({ order, associate, custid, amount }) {
    const response = await fetch('http://blitz.cs.niu.edu/PurchaseOrder/', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
        },
        body: JSON.stringify({
            order: String(order),
            associate: String(associate),
            custid: String(custid),
            amount: String(amount),
        }),
    });

    return await response.json();
}

function generateOrderID(length = 16) {
    const charset = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let id = '';
    for (let i = 0; i < length; i++) {
        id += charset[crypto.randomInt(charset.length)];
    }

    return id;
}

router.post('/:id/process-order', async (request, response) => {
    try {
        console.log('getting quote...')

        const rows = await query(
            'SELECT quote_id, associate_id, customer_id, total_amount FROM Quotes WHERE quote_id = ?',
            [request.params.id]
        );
        const quote = rows[0];
        if (!quote) return response.status(404).json({ error: `Quote ${request.params.id} not found` });

        console.log('processing order...')

        const result = await processOrder({
            order: `O-${generateOrderID()}`,
            associate: quote.associate_id,
            custid: quote.customer_id,
            amount: Number(quote.total_amount).toFixed(2),

        });

        console.log('received a response...')

        if (result.errors) {
            console.log(result.errors)
            return response.status(400).json({ errors: result.errors });
        }
        
        console.log('PO response:', result);

        console.log('updating quote')

        // update quote status
        const commission = parseFloat(String(result.commission).replace('%', ''));
        await query(
            'UPDATE Quotes SET process_date = ?, commission = ?, status = ? WHERE quote_id = ?',
            [result.processDay, commission, 'finalized', quote.quote_id]
        );

        console.log('updating associate commission')

        // get current associate commission
        const assocRows = await query(
            'SELECT commission FROM Associate WHERE associate_id = ?',
            [quote.associate_id]
        )

        if (!assocRows[0]) {
            return response.status(404).json({ error: `Associate '${quote.associate_id}' not found` });
        }

        // update associate commission
        const current = Number(assocRows[0].commission) || 0;
        const earned = Number(quote.total_amount) * commission / 100;
        await query(
            'UPDATE Associate SET commission = commission + ? WHERE associate_id = ?',
            [earned, quote.associate_id]
        )

        response.json({ commission, earned, processDay: result.processDay, });
    } catch (err) {
        response.status(500).json({ error: err.message });
    }
})


module.exports = router