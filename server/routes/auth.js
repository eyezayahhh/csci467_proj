const express = require('express')
const router = express.Router()

const { verifyPassword } = require('../passwords')

const { query } = require('../database')

function invalidCredentialsError(response) {
    return response.status(401).json({ error: 'Invalid username or password.' })
}

function regenerateSession(request) {
    return new Promise((resolve, reject) => {
        request.session.regenerate(err => (err ? reject(err) : resolve()))
    })
}

// '/api/login' (GET) -- 
router.post('/login', async (request, response) => {
    try {
        const { username, password } = request.body ?? {}
        
        // check if username and password exist
        if ((typeof(username) != 'string' || username == null) 
                || (typeof(password) != 'string' || password == null)) {
            return invalidCredentialsError(response)
        }

        const rows = await query('SELECT associate_id, name, password_hash FROM Associate WHERE name = ?', [username])

        if (rows.length == 0) { return invalidCredentialsError(response) }

        const access_granted = await verifyPassword(password, rows[0].password_hash)
        if (!access_granted) { return invalidCredentialsError(response) }

        console.log(`LOGGING IN '${username}'...`);
        const { associate_id, name } = rows[0]

        await regenerateSession(request)                      
        request.session.user = { id: associate_id, name: name }
        response.json({ id: associate_id, name: username })
    } catch (err) {
        response.status(500).json({ error: 'An internal server error occured.' })
        console.log(err)
    }
})

// '/api/me' (GET) -- returns currently logged in assocaite data
router.get('/me', async (request, response) => {
    if (request.session.user == null) {
        response.status(401).json({error: 'Not logged in.'})
    } else {
        console.log(`RESTORING SESSION FOR USER '${request.session.user.name}'...`)
        response.json(request.session.user)
    }
})

// '/api/logout' (POST) -- logs out of specified associate
router.post('/logout', async (request, response) => {
    request.session.destroy((err) => {
        if (err) {
            console.error(err)
            return response.status(500).json({ error: "Failed to log out." })
        }

        response.clearCookie('connect.sid')
        response.json({ ok: true })
    })
})

module.exports = router