require('dotenv').config();

const { query, run } = require('./database');
const { legacyQuery } = require('./legacyDatabase');

const express = require('express');
const session = require('express-session');
const cors = require('cors');
const morgan = require('morgan');

const app = express();

// middleware
app.use(cors());
app.use(morgan('combined'));
app.use(express.json());
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    sameSite: 'lax',
    maxAge: (1000 * 60 * 60) * 8, // 8 hours in ms
  },
}))

// linked routes
app.use('/api', require('./routes/auth'))   // authentication ('/api/login', '/api/logout', etc.) 
app.use('/api/associates', require('./routes/admin'))
app.use('/api/health', require('./routes/health'))
app.use('/api/quotes', require('./routes/quotes'))
app.use('/api/legacy/customers', require('./routes/legacyCustomers'))

module.exports = app


// fallback routes (unknown)
app.use('/api', (request, response) => {
  response.status(404).send({
    message: "unknown API route"
  })
})

app.use((err, request, response, next) => {}) // error handler

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`API listening on http://localhost:${PORT}`);
});