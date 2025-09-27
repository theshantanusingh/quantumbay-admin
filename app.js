const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const methodOverride = require('method-override');
const { errorHandler, notFound } = require('./middleware/error');
require('dotenv').config();

const app = express();

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log(err));

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method'));
app.use(express.static('public'));

// Session
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false
}));

// EJS Setup
app.set('view engine', 'ejs');

// Routes
app.use('/', require('./routes/admin'));
app.use('/services', require('./routes/services'));
app.use('/customers', require('./routes/customers'));
app.use('/orders', require('./routes/orders'));
app.use('/admins', require('./routes/admins'));
app.use('/reports', require('./routes/reports'));
app.use('/settings', require('./routes/settings'));  // NEW

// Error handling middleware
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
