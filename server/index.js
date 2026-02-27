const express = require('express');
const session = require('express-session');
const cors = require('cors');
const { errorHandler } = require('./middleware/error');
const productsRouter = require('./routes/products');
const blogRouter = require('./routes/blog');
const usersRouter = require('./routes/users');
const addressesRouter = require('./routes/addresses');
const cartRouter = require('./routes/cart');
const ordersRouter = require('./routes/orders');

const app = express();
const PORT = process.env.PORT || 3000;

const allowedOrigins = [
  'http://127.0.0.1:5500',
  'http://localhost:5500',
];

app.use(cors({
  origin: (origin, cb) => {
    if (!origin || allowedOrigins.includes(origin)) cb(null, true);
    else cb(null, false);
  },
  credentials: true,
}));
app.use(express.json());

app.use(session({
  name: 'miaou.sid',
  secret: process.env.SESSION_SECRET || 'miaou-market-secret-change-in-production',
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    sameSite: 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000,
    secure: false,
  },
}));

app.use('/api/products', productsRouter);
app.use('/api/blog', blogRouter);
app.use('/api/users', usersRouter);
app.use('/api/users/me/addresses', addressesRouter);
app.use('/api/cart', cartRouter);
app.use('/api/orders', ordersRouter);

app.use((req, res) => {
  res.status(404).json({ error: true, message: 'Route non trouvée' });
});

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Miaou Market API : http://localhost:${PORT}`);
});
