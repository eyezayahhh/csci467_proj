const path = require('path')
const result = require('dotenv').config({ path: path.join(__dirname, '..', '.env') })
console.log('dotenv error:', result.error, '| secret loaded:', !!process.env.SESSION_SECRET)

const express = require('express');
const session = require('express-session');
const cors = require('cors');
const morgan = require('morgan');

// setup app
const app = express();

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

// fallback routes (unknown)
app.use('/api', (request, response) => {
  response.status(404).send({
    message: "unknown API route"
  })
})

// error handler
app.use(function(err, req, res, next) {
  res.status(500);
  res.send("Oops, something went wrong.")
  console.log(err)
});

// listen at given port or port 3000
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`API listening on http://localhost:${PORT}`);
});

module.exports = app