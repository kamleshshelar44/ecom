require('dotenv').config();
const express = require('express');
const cors = require('cors');
const productRoutes = require('./app/routes/productRoutes');
const orderRoutes = require('./app/routes/orderRoutes');

const app = express();
const PORT = process.env.PORT || 82;


app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
